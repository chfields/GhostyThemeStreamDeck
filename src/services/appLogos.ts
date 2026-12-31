import * as fs from 'node:fs';
import * as zlib from 'node:zlib';
import { ClaudeState, OpenAiKind } from './desktopSessions';
import { svgText } from './svgText';

/** A logo as image addresses, in white and in the app's own near-black */
export interface Logo { white: string; dark: string }

// Read from the installed apps, so this plugin doesn't distribute anyone's logo
const OPENAI_FILE = '/Applications/ChatGPT.app/Contents/Resources/chatgptTemplate@2x.png';
const CLAUDE_FILE = '/Applications/Claude.app/Contents/Resources/TrayIconTemplate@3x.png';
const loaded = new Map<string, Logo | null>();

export const openAiLogo = () => appLogo(OPENAI_FILE);
export const claudeLogo = () => appLogo(CLAUDE_FILE);

/** A logo from an installed app, or null if it can't be used */
function appLogo(file: string): Logo | null {
  let logo = loaded.get(file);
  if (logo === undefined) {
    logo = null;
    try {
      const dark = fs.readFileSync(file);
      const white = whiten(dark);
      if (white) logo = { white: address(white), dark: address(dark) };
    } catch {
      // Not installed, or moved by an update: buttons get text only
    }
    loaded.set(file, logo);
  }
  return logo;
}

/** The logo with a dark copy just behind it, like the text on buttons */
export function drawLogo(logo: Logo, x: number, y: number, size: number): string {
  const image = (href: string, offset: number) =>
    `<image x="${x + offset}" y="${y + offset}" width="${size}" height="${size}" xlink:href="${href}" xmlns:xlink="http://www.w3.org/1999/xlink"/>`;
  return `${image(logo.dark, 1.5)}\n${image(logo.white, 0)}`;
}

/**
 * What marks a button as ChatGPT or Codex: a small logo in the bottom corner, or a large one in the
 * middle when the button has no other icon
 */
export function openAiBadge(kind: OpenAiKind, logo: Logo | null, large = false): string {
  const label = (text: string, x: number) => `${svgText(132.5, 13, text, '#1F2937', x + 1.5)}\n${svgText(131, 13, text, '#FFFFFF', x)}`;
  if (!logo) return kind === 'codex' ? label('Codex', 28) : label('GPT', 24);
  return `${large ? drawLogo(logo, 50, 84, 44) : drawLogo(logo, 9, 105, 30)}${kind === 'codex' ? `\n${label('Codex', 115)}` : ''}`;
}

/** What marks a button as Claude. The waiting icon is Claude's mascot, so it needs no logo. */
export function claudeBadge(state: ClaudeState, logo: Logo | null): string {
  // Slightly larger than OpenAI's, because the file has a wider margin around the logo
  return logo && state !== 'waiting' && state !== 'notRunning' ? drawLogo(logo, 6, 102, 36) : '';
}

/** Make every pixel of a PNG white, keeping its transparency. Null unless it is 8-bit RGBA. */
export function whiten(png: Buffer): Buffer | null {
  try {
    if (png.toString('latin1', 1, 4) !== 'PNG') return null;
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    if (png[24] !== 8 || png[25] !== 6 || png[28] !== 0) return null;

    const parts: Buffer[] = [];
    for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12) {
      if (png.toString('latin1', at + 4, at + 8) === 'IDAT') parts.push(png.subarray(at + 8, at + 8 + png.readUInt32BE(at)));
    }
    const raw = zlib.inflateSync(Buffer.concat(parts));
    const stride = width * 4 + 1; // each row starts with a byte saying how it was stored
    const out = Buffer.alloc(stride * height, 255);
    for (let row = 0; row < height; row++) {
      const start = row * stride;
      const filter = raw[start];
      out[start] = 0;
      // Only transparency is kept, and it depends only on neighbouring transparency
      for (let i = start + 4; i < start + stride; i += 4) {
        const left = i - start > 4 ? out[i - 4] : 0;
        const up = row > 0 ? out[i - stride] : 0;
        const upLeft = row > 0 && i - start > 4 ? out[i - stride - 4] : 0;
        const add = [0, left, up, (left + up) >> 1, paeth(left, up, upLeft)][filter];
        if (add === undefined) return null;
        out[i] = (raw[i] + add) & 255;
      }
    }
    return Buffer.concat([png.subarray(0, 33), chunk('IDAT', zlib.deflateSync(out)), chunk('IEND', Buffer.alloc(0))]);
  } catch {
    return null;
  }
}

function paeth(left: number, up: number, upLeft: number): number {
  const estimate = left + up - upLeft;
  const [a, b, c] = [left, up, upLeft].map(value => Math.abs(estimate - value));
  return a <= b && a <= c ? left : b <= c ? up : upLeft;
}

function chunk(type: string, data: Buffer): Buffer {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'latin1');
  data.copy(out, 8);
  out.writeUInt32BE(zlib.crc32(out.subarray(4, data.length + 8)), data.length + 8);
  return out;
}

function address(png: Buffer): string {
  return `data:image/png;base64,${png.toString('base64')}`;
}
