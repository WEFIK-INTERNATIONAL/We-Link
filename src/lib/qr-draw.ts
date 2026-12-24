/** Draws QR codes, in the build and in the browser, and flies one into the next. */

/** The dark squares of a picture: their middles, on a board `size` squares wide. */
export interface Board {
  size: number;
  /** Width of one square. Less than 1 while flying. */
  side: number;
  on: [x: number, y: number][];
}

/** Reads what `encode` in qr.ts wrote. */
export const unpack = (hex: string): Board => {
  const bits = [...hex].map((c) => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
  const size = Math.floor(Math.sqrt(bits.length));
  const on: Board['on'] = [];
  for (let i = 0; i < size * size; i++) if (bits[i] === '1') on.push([(i % size) + 0.5, Math.floor(i / size) + 0.5]);
  return { size, side: 1, on };
};

/** SVG path. */
export const draw = ({ side, on }: Board) => {
  const at = (n: number) => +(n - side / 2).toFixed(2);
  const s = +side.toFixed(2);
  return on.map(([x, y]) => `M${at(x)} ${at(y)}h${s}v${s}h${-s}z`).join('');
};

/** Clockwise from the left, so squares swirl to their new place instead of crossing over. */
const round = ({ size, on }: Board) =>
  on
    .map((at) => ({ at, turn: Math.atan2(at[1] - size / 2, at[0] - size / 2) }))
    .sort((a, b) => a.turn - b.turn)
    .map(({ at }) => at);

/** Every moment between two pictures: 0 is `from`, 1 is `to`. */
export const flight = (from: Board, to: Board) => {
  const scale = to.size / from.size;
  const [a, b] = [round(from), round(to)];
  const n = Math.max(a.length, b.length);
  return (t: number): Board => ({
    size: to.size,
    side: (from.side * scale * (1 - t) + to.side * t) * (1 - Math.sin(Math.PI * t) * 0.2),
    on: Array.from({ length: n }, (_, i) => {
      const [x0, y0] = a[Math.floor((i * a.length) / n)].map((v) => v * scale);
      const [x1, y1] = b[Math.floor((i * b.length) / n)];
      // The middle settles first.
      const wait = (Math.hypot(x1 - to.size / 2, y1 - to.size / 2) / to.size) * 0.5;
      const k = Math.min(1, Math.max(0, (t - wait) / 0.64));
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      const swirl = Math.sin(Math.PI * e) * 0.18;
      return [x0 + (x1 - x0) * e + (y1 - y0) * swirl, y0 + (y1 - y0) * e - (x1 - x0) * swirl];
    }),
  });
};

export type Picture = SVGSVGElement | HTMLImageElement;

/** An icon or a picture, set out in the same squares. Empty while a picture is still loading. */
export const logo = (picture: Picture): Board => {
  const size = 29;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const pen = canvas.getContext('2d', { willReadFrequently: true })!;
  const icon = picture instanceof SVGSVGElement ? picture : undefined;
  const { width, height } = icon?.viewBox.baseVal ?? { width: 24, height: 24 };
  // One square of room on each side. A whole number, so that straight edges stay straight.
  const scale = (size - 2) / Math.max(width, height);
  pen.setTransform(scale, 0, 0, scale, (size - width * scale) / 2, (size - height * scale) / 2);
  if (picture instanceof HTMLImageElement) pen.drawImage(picture, 0, 0, width, height);
  pen.lineWidth = 2.2;
  pen.lineCap = pen.lineJoin = 'round';
  for (const path of icon?.querySelectorAll('path') ?? []) {
    const shape = new Path2D(path.getAttribute('d')!);
    if (icon!.classList.contains('line')) pen.stroke(shape);
    else pen.fill(shape);
  }
  const { data } = pen.getImageData(0, 0, size, size);
  const on: Board['on'] = [];
  for (let i = 0; i < size * size; i++) {
    const [r, g, b, a] = data.subarray(i * 4);
    // White parts of a picture are holes.
    if (a > 127 && r * 0.3 + g * 0.59 + b * 0.11 < 188) on.push([(i % size) + 0.5, Math.floor(i / size) + 0.5]);
  }
  return { size, side: 1, on };
};

/**
 * Brings a drawn code to life. Call the result with one or more pictures: the
 * squares fly to each in turn and stay on the last. `landing` is called when
 * they are about to settle there.
 */
export const living = (svg: SVGSVGElement, now: Board) => {
  const path = svg.querySelector('path')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let pause = 0;
  const show = (board: Board) => path.setAttribute('d', draw((now = board)));

  return (stops: Board[], landing?: () => void) => {
    cancelAnimationFrame(frame);
    clearTimeout(pause);
    if (still.matches) stops = stops.slice(-1);
    const next = () => {
      const to = stops.shift();
      if (!to) return;
      svg.setAttribute('viewBox', `0 0 ${to.size} ${to.size}`);
      if (still.matches) {
        show(to);
        return landing?.();
      }
      const at = flight(now, to);
      const start = performance.now();
      const step = (time: number) => {
        const t = Math.max(0, (time - start) / 460);
        show(t < 1 ? at(t) : to);
        if (t > 0.75 && !stops.length) {
          landing?.();
          landing = undefined;
        }
        if (t < 1) frame = requestAnimationFrame(step);
        else pause = window.setTimeout(next, 240);
      };
      step(start);
    };
    next();
  };
};
