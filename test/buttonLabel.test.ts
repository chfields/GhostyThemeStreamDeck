import test from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import { labelImage, splitTitle } from '../src/services/buttonLabel';

const ICON = '<svg viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg"><rect fill="#EF4444"/></svg>\n';
const draw = (title: string) => decodeURIComponent(labelImage(ICON, title).replace('data:image/svg+xml,', ''));

test('a short name stays on one line', () => {
  assert.deepEqual(splitTitle('my-project'), ['my-project']);
  assert.deepEqual(splitTitle('elevenchars'), ['elevenchars']);
});

test('a longer name breaks at the space or hyphen nearest its middle', () => {
  assert.deepEqual(splitTitle('Stream Deck plugin'), ['Stream Deck', 'plugin']);
  assert.deepEqual(splitTitle('payments-service'), ['payments-', 'service']);
  assert.deepEqual(splitTitle('abcdefghijklmnop'), ['abcdefgh', 'ijklmnop']);
});

test('a line that is still too long ends in an ellipsis', () => {
  assert.deepEqual(splitTitle('Investigating authentication'), ['Investigat…', 'authentica…']);
});

test('emoji are never cut in half, and broken or control characters are dropped', () => {
  assert.deepEqual(splitTitle('🚀'.repeat(12)), ['🚀'.repeat(6), '🚀'.repeat(6)]);
  assert.deepEqual(splitTitle('a\u0007b\ud83dc'), ['abc']);
  assert.doesNotThrow(() => draw('Fixing the 🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀\ud83d'));
});

test('the name is drawn over the icon in the project button\'s font', () => {
  const svg = draw('Fix <a> & b plus more');
  assert.match(svg, /<rect fill="#EF4444"\/>/);
  assert.match(svg, /font-family="Helvetica, Arial"[^>]*font-size="22"[^>]*font-weight="bold"/);
  assert.match(svg, />Fix &lt;a&gt; &amp;</);
  assert.match(svg, /<\/text>\s*<\/svg>\s*$/);
});

test('without a name the icon is unchanged', () => {
  assert.equal(draw(''), ICON);
});

test('every state image can take a label', () => {
  const dir = 'com.chfields.ghostty-claude.sdPlugin/images';
  for (const name of ['asking', 'waiting', 'working', 'running', 'not-running', 'workstream', 'search', 'new']) {
    const image = labelImage(fs.readFileSync(`${dir}/${name}.svg`, 'utf-8'), 'Name');
    assert.match(decodeURIComponent(image), />Name<\/text>\s*<\/svg>\s*$/, name);
  }
});

test('a number at the end is kept when the name is shortened', () => {
  assert.deepEqual(splitTitle('GardenApp 2'), ['GardenApp 2']);
  assert.deepEqual(splitTitle('streamdeck-session-access 2'), ['streamdeck-', 'session-… 2']);
  assert.deepEqual(splitTitle('streamdeck-session-access 12'), ['streamdeck-', 'session… 12']);
});
