/** Draws QR codes, in the build and in the browser. */

/** Cells per side. Every code is the same size so one can turn into another. */
export const SIZE = 29;

export const unpack = (hex: string) =>
  [...hex].map((c) => parseInt(c, 16).toString(2).padStart(4, '0')).join('');

/** SVG path for `to`. As t goes from 0 to 1 it grows out of `from`, middle first. */
export const draw = (to: string, from = to, t = 1) => {
  let d = '';
  for (let i = 0; i < SIZE * SIZE; i++) {
    if (to[i] === '0' && from[i] === '0') continue;
    const x = i % SIZE;
    const y = (i / SIZE) | 0;
    const k = Math.min(1, Math.max(0, t * 2 - Math.hypot(x - 14, y - 14) / 20));
    const s = to[i] === from[i] ? 1 : to[i] === '1' ? k : 1 - k;
    if (s) d += `M${x + (1 - s) / 2} ${y + (1 - s) / 2}h${s}v${s}h${-s}z`;
  }
  return d;
};
