import { svgText } from './svgText';

const MAX_LINE = 11;

/** Split a name over at most two lines, at the space or hyphen nearest its middle if it has one */
export function splitTitle(title: string): string[] {
  // Whole characters, so an emoji is never cut in half. Halves already in the name, and control characters, can't be drawn.
  const letters = [...title].filter(letter => !/^[\p{Cc}\p{Cs}]$/u.test(letter));
  if (letters.length <= MAX_LINE) return letters.length > 0 ? [letters.join('')] : [];

  const middle = Math.floor(letters.length / 2);
  const breaks = letters
    .map((letter, index) => ({ letter, index }))
    .filter(({ letter, index }) => (letter === ' ' || letter === '-') && index > 0 && index < letters.length - 1)
    .sort((a, b) => Math.abs(a.index - middle) - Math.abs(b.index - middle));
  // A hyphen stays at the end of the first line; a space is dropped
  const end = breaks[0] ? breaks[0].index + 1 : middle;
  return [letters.slice(0, end), letters.slice(end)].map(line => {
    const text = line.join('').trim();
    const trimmed = [...text];
    if (trimmed.length <= MAX_LINE) return text;
    // A number at the end may be all that tells two sessions apart
    const number = text.match(/ \d{1,2}$/)?.[0] ?? '';
    return `${trimmed.slice(0, MAX_LINE - 1 - number.length).join('')}…${number}`;
  });
}

/** Draw a name above the icon in a button image, and any extra artwork over it */
export function labelImage(svg: string, title: string, extra = ''): string {
  const name = splitTitle(title).map((line, index) => {
    const y = 32 + index * 26;
    // A dark copy just behind keeps white text readable on the amber and green buttons
    return `${svgText(y + 1.5, 22, line, '#1F2937', 73.5)}\n${svgText(y, 22, line)}`;
  }).join('\n');
  const label = [name, extra].filter(Boolean).join('\n');
  return `data:image/svg+xml,${encodeURIComponent(label ? svg.replace(/<\/svg>\s*$/, `${label}\n</svg>`) : svg)}`;
}
