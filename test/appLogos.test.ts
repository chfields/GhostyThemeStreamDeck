import test from 'node:test';
import assert from 'node:assert/strict';
import * as zlib from 'node:zlib';
import { claudeCodeBadge, cutOutCodex, openAiBadge, startBadge, whiten } from '../src/services/appLogos';
import { labelImage } from '../src/services/buttonLabel';

function chunk(type: string, data: Buffer): Buffer {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'latin1');
  data.copy(out, 8);
  out.writeUInt32BE(zlib.crc32(out.subarray(4, data.length + 8)), data.length + 8);
  return out;
}
function png(rows: number[][], colorType = 6): Buffer {
  const head = Buffer.alloc(13);
  head.writeUInt32BE((rows[0].length - 1) / 4, 0);
  head.writeUInt32BE(rows.length, 4);
  head.set([8, colorType, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head),
    chunk('IDAT', zlib.deflateSync(Buffer.from(rows.flat()))), chunk('IEND', Buffer.alloc(0))]);
}
const pixels = (image: Buffer) => {
  const at = image.indexOf('IDAT');
  return [...zlib.inflateSync(image.subarray(at + 4, at + 4 + image.readUInt32BE(at - 4)))];
};

test('every pixel turns white and keeps its transparency, for each way a row can be stored', () => {
  // Two pixels a row, with transparency 10 and 200. The first byte of a row is how it is stored.
  const image = png([
    [0, 5, 6, 7, 10, 1, 2, 3, 200],
    [1, 5, 6, 7, 10, 252, 252, 252, 190],
    [2, 0, 0, 0, 0, 0, 0, 0, 0],
    [3, 3, 3, 4, 5, 0, 0, 0, 95],
    [4, 0, 0, 0, 0, 0, 0, 0, 0],
  ]);
  const row = [0, 255, 255, 255, 10, 255, 255, 255, 200];
  assert.deepEqual(pixels(whiten(image)!), [row, row, row, row, row].flat());
});

test('an image it can\'t recolor gives nothing', () => {
  assert.equal(whiten(Buffer.from('not a png')), null);
  assert.equal(whiten(png([[0, 1, 2, 3, 4]], 2)), null);
});

test('the badge has the logo it is given, and no label', () => {
  const logo = { white: 'data:image/png;base64,AAA', dark: 'data:image/png;base64,BBB' };
  assert.match(openAiBadge('chatgpt', logo), /AAA/);
  assert.doesNotMatch(openAiBadge('chatgpt', logo), /<text/);
  assert.match(openAiBadge('chatgpt', logo), /width="30"/);
  assert.match(openAiBadge('chatgpt', logo, true), /width="44"/);
  assert.match(openAiBadge('codex', logo), /AAA/);
  assert.doesNotMatch(openAiBadge('codex', logo), /<text/);
});

test('without the logo there is a label instead', () => {
  assert.match(openAiBadge('chatgpt', null), />GPT</);
  assert.match(openAiBadge('codex', null), />Codex</);
});

test('a badge is drawn even on a button with no name', () => {
  assert.match(decodeURIComponent(labelImage('<svg></svg>', '', '<g id="b"/>')), /<g id="b"\/>\s*<\/svg>$/);
});

test('Claude Code sessions have its mascot unless their icon already shows it, or it isn\'t running', () => {
  for (const state of ['asking', 'working', 'running'] as const) assert.match(claudeCodeBadge(state), /class="mascot"/);
  for (const state of ['waiting', 'notRunning'] as const) assert.equal(claudeCodeBadge(state), '');
});

test('the Codex shape is cut out of its icon: colored parts stay, the background and symbol go', () => {
  const [dark, shape, symbol, clear] = [[30, 30, 30, 255], [90, 110, 255, 255], [225, 230, 255, 255], [0, 0, 0, 0]];
  const edge = [170, 170, 172, 255]; // the square has a light gray edge
  const image = png([
    [0, ...edge, ...edge, ...dark, ...clear],
    [0, ...dark, ...shape, ...symbol, ...dark],
    [0, ...dark, ...shape, ...shape, ...dark],
    [0, ...clear, ...dark, ...dark, ...clear],
  ]);
  const cut = cutOutCodex(image, 2)!;
  // Cropped to the shape: three opaque pixels, and a hole where the symbol is
  assert.deepEqual(pixels(cut.white), [0, 255, 255, 255, 255, 255, 255, 255, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255]);
  assert.equal(cutOutCodex(Buffer.from('not a png'), 2), null);
  assert.equal(cutOutCodex(png([[0, ...dark]]), 2), null);
});

test('a choice shows whose session it starts', () => {
  const logo = { white: 'data:image/png;base64,AAA', dark: 'data:image/png;base64,BBB' };
  assert.match(startBadge('claude', null), /class="mascot"/);
  assert.match(startBadge('claudeChat', logo), /AAA/);
  assert.match(startBadge('codex', logo), /AAA/);
  assert.equal(startBadge('codex', null), ''); // the name is already on the button
  assert.equal(startBadge('ghostty', null), '');
});
