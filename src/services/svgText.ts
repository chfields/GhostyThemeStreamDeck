/** The one text style all buttons share: a centered line of bold text. `y` is the baseline. */
export function svgText(y: number, size: number, content: string, fill = '#FFFFFF', x = 72): string {
  return `<text x="${x}" y="${y}" font-family="Helvetica, Arial" font-size="${size}" font-weight="bold" fill="${fill}" text-anchor="middle">${escapeXml(content)}</text>`;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
