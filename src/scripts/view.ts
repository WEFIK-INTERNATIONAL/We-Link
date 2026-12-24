/** A full-screen view. It pours out of the button that opened it, as smoke. */
import { smoke } from '~/lib/smoke';
import { $ } from './page';

type Point = [x: number, y: number];

export const still = matchMedia('(prefers-reduced-motion: reduce)');

export const view = (dialog: HTMLDialogElement) => {
  let puff: ReturnType<typeof smoke>;
  let from: Point = [0, 0];

  /** The button, or a point on the screen. */
  const open = async (at: Element | Point) => {
    if (document.querySelector('dialog[open]')) return;
    if (at instanceof Element) {
      const { x, y, width, height } = (at.querySelector('.mark') ?? at).getBoundingClientRect();
      from = [x + width / 2, y + height / 2];
    } else {
      from = at;
    }
    dialog.classList.toggle('full', still.matches);
    dialog.showModal();
    if (still.matches) return;
    puff ??= smoke($<HTMLCanvasElement>('canvas', dialog));
    await puff?.pour(1, ...from);
    if (dialog.open && !dialog.classList.contains('leaving')) dialog.classList.add('full');
  };

  const reset = () => {
    if (dialog.open) return;
    dialog.classList.remove('full', 'leaving');
    puff?.pour(0, ...from);
  };

  const close = async () => {
    if (!dialog.open || dialog.classList.contains('leaving')) return;
    dialog.classList.remove('full');
    dialog.classList.add('leaving');
    if (!still.matches) await puff?.pour(0, ...from);
    dialog.close();
    reset();
  };

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  // Browsers may close it themselves, for example on a second Escape.
  dialog.addEventListener('close', reset);
  $('.close', dialog).addEventListener('click', close);

  return { dialog, open, close, stir: () => puff?.stir() };
};
