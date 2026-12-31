import test from 'node:test';
import assert from 'node:assert/strict';
import * as zlib from 'node:zlib';
import { claudeBadge, openAiBadge, whiten } from '../src/services/appLogos';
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

test('the badge has the logo, and a label only for Codex', () => {
  const logo = { white: 'data:image/png;base64,AAA', dark: 'data:image/png;base64,BBB' };
  assert.match(openAiBadge('chatgpt', logo), /AAA/);
  assert.doesNotMatch(openAiBadge('chatgpt', logo), /<text/);
  assert.match(openAiBadge('chatgpt', logo), /width="30"/);
  assert.match(openAiBadge('chatgpt', logo, true), /width="44"/);
  assert.match(openAiBadge('codex', logo), /AAA[\s\S]*>Codex</);
});

test('without the logo there is a label instead', () => {
  assert.match(openAiBadge('chatgpt', null), />GPT</);
  assert.match(openAiBadge('codex', null), />Codex</);
});

test('a badge is drawn even on a button with no name', () => {
  assert.match(decodeURIComponent(labelImage('<svg></svg>', '', '<g id="b"/>')), /<g id="b"\/>\s*<\/svg>$/);
});

test('Claude sessions have the logo unless their icon already shows Claude, or it isn\'t running', () => {
  const logo = { white: 'data:image/png;base64,AAA', dark: 'data:image/png;base64,BBB' };
  for (const state of ['asking', 'working', 'running'] as const) assert.match(claudeBadge(state, logo), /AAA/);
  for (const state of ['waiting', 'notRunning'] as const) assert.equal(claudeBadge(state, logo), '');
  assert.equal(claudeBadge('working', null), '');
});
