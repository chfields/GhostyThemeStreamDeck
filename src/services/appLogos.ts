import * as fs from 'node:fs';
import * as zlib from 'node:zlib';
import { ClaudeState, OpenAiKind } from './desktopSessions';
import type { StartApp } from './startSession';
import { svgText } from './svgText';

/** A logo as image addresses, in white and in the app's own near-black */
export interface Logo { white: string; dark: string }

// Read from the installed apps, so this plugin doesn't distribute anyone's logo
const OPENAI_FILE = '/Applications/ChatGPT.app/Contents/Resources/chatgptTemplate@2x.png';
const CLAUDE_FILE = '/Applications/Claude.app/Contents/Resources/TrayIconTemplate@3x.png';
const CODEX_FILE = '/Applications/ChatGPT.app/Contents/Resources/icon-codex-dark-color.png';
const loaded = new Map<string, Logo | null>();

export const openAiLogo = () => appLogo(OPENAI_FILE, recolor);
export const claudeLogo = () => appLogo(CLAUDE_FILE, recolor);
export const codexLogo = () => appLogo(CODEX_FILE, png => cutOutCodex(png, 88));

/** A logo from an installed app, or null if it can't be used */
function appLogo(file: string, prepare: (png: Buffer) => { white: Buffer; dark: Buffer } | null): Logo | null {
  let logo = loaded.get(file);
  if (logo === undefined) {
    logo = null;
    try {
      const images = prepare(fs.readFileSync(file));
      if (images) logo = { white: address(images.white), dark: address(images.dark) };
    } catch {
      // Not installed, or moved by an update: buttons get text only
    }
    loaded.set(file, logo);
  }
  return logo;
}

/** For a file that is already the logo's shape in near-black */
function recolor(dark: Buffer): { white: Buffer; dark: Buffer } | null {
  const white = whiten(dark);
  return white && { white, dark };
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
  return large ? drawLogo(logo, 50, 84, 44) : drawLogo(logo, 9, 105, 30);
}

// Claude Code's mascot, as on the waiting icon. The eyes are holes.
const MASCOT = 'M8 0h52v8h8v8h-8v8h-2v8h-6v-8h-4v8h-6v-8H26v8h-6v-8h-4v8h-6v-8h-2v-8H0V8h8z M20 4h4v6h-4z M44 4h4v6h-4z';

/** What marks a button as Claude Code. The waiting icon is the mascot already, so it needs nothing. */
export function claudeCodeBadge(state: ClaudeState): string {
  if (state === 'waiting' || state === 'notRunning') return '';
  const mascot = (fill: string, x: number, y: number) =>
    `<path class="mascot" d="${MASCOT}" fill="${fill}" fill-rule="evenodd" transform="translate(${x} ${y}) scale(0.5)"/>`;
  return `${mascot('#1F2937', 9.5, 115.5)}\n${mascot('#FFFFFF', 8, 114)}`;
}

/** The large mark on a button that starts a session. Ghostty's icon is part of its image. */
export function startBadge(app: StartApp, logo: Logo | null): string {
  if (app === 'claude') return `<path class="mascot" d="${MASCOT}" fill="#FFFFFF" fill-rule="evenodd" transform="translate(38 80)"/>`;
  return logo && app !== 'ghostty' ? drawLogo(logo, 48, 70, 48) : '';
}

/** Make every pixel of a PNG white, keeping its transparency. Null if it can't be read. */
export function whiten(png: Buffer): Buffer | null {
  const image = decode(png);
  return image && encode(image.width, image.height, WHITE, at => image.rgba[at * 4 + 3]);
}

/**
 * The flower shape from the Codex app icon, with its ">_" symbol as a hole. Null if it isn't there.
 * The icon is a colorful shape on a dark square, with a near-white symbol on it.
 */
export function cutOutCodex(png: Buffer, size: number): { white: Buffer; dark: Buffer } | null {
  const image = decode(png);
  if (!image) return null;
  const { width, height, rgba } = image;
  const ramp = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));
  const colored = (x: number, y: number) => {
    const at = (y * width + x) * 4;
    // How much bluer than gray it is, which leaves out the square, its light edge and the symbol
    return ramp(rgba[at + 2] - Math.min(rgba[at], rgba[at + 1]), 30, 60) * (rgba[at + 3] / 255);
  };
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (colored(x, y) <= 0.5) continue;
      [left, top, right, bottom] = [Math.min(left, x), Math.min(top, y), Math.max(right, x), Math.max(bottom, y)];
    }
  }
  if (right < 0) return null;

  // Shrunk by averaging, which also gives it smooth edges
  const step = Math.max(right - left + 1, bottom - top + 1) / size;
  const alpha = new Uint8Array(size * size);
  for (let at = 0; at < alpha.length; at++) {
    const [column, row] = [at % size, Math.floor(at / size)];
    let [sum, count] = [0, 0];
    for (let y = Math.floor(top + row * step); y < top + (row + 1) * step; y++) {
      for (let x = Math.floor(left + column * step); x < left + (column + 1) * step; x++) {
        count++;
        if (x < width && y < height) sum += colored(x, y);
      }
    }
    alpha[at] = Math.round((255 * sum) / count);
  }
  return { white: encode(size, size, WHITE, at => alpha[at]), dark: encode(size, size, DARK, at => alpha[at]) };
}

const WHITE = [255, 255, 255];
const DARK = [31, 41, 55];

/** Only 8-bit RGBA, which is what the apps use */
function decode(png: Buffer): { width: number; height: number; rgba: Buffer } | null {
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
    const stride = width * 4;
    const rgba = Buffer.alloc(stride * height);
    for (let row = 0; row < height; row++) {
      const from = row * (stride + 1); // each row starts with a byte saying how it was stored
      const to = row * stride;
      for (let i = 0; i < stride; i++) {
        const left = i >= 4 ? rgba[to + i - 4] : 0;
        const up = row > 0 ? rgba[to + i - stride] : 0;
        const upLeft = row > 0 && i >= 4 ? rgba[to + i - stride - 4] : 0;
        let add: number;
        switch (raw[from]) {
          case 0: add = 0; break;
          case 1: add = left; break;
          case 2: add = up; break;
          case 3: add = (left + up) >> 1; break;
          case 4: add = paeth(left, up, upLeft); break;
          default: return null;
        }
        rgba[to + i] = (raw[from + 1 + i] + add) & 255;
      }
    }
    return { width, height, rgba };
  } catch {
    return null;
  }
}

/** A one-color PNG with the given transparency at each pixel */
function encode(width: number, height: number, color: number[], alpha: (at: number) => number): Buffer {
  const rows = Buffer.alloc((width * 4 + 1) * height);
  for (let at = 0; at < width * height; at++) {
    rows.set([...color, alpha(at)], at * 4 + Math.floor(at / width) + 1);
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(rows)), chunk('IEND', Buffer.alloc(0))]);
}

function paeth(left: number, up: number, upLeft: number): number {
  const estimate = left + up - upLeft;
  const a = Math.abs(estimate - left);
  const b = Math.abs(estimate - up);
  const c = Math.abs(estimate - upLeft);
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
