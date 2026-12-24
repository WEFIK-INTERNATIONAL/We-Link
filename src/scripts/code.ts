/** A QR code that can change: its squares, and the logo in the middle. */
import { living, logo, unpack, type Board, type Picture } from '~/lib/qr-draw';
import { $ } from './page';

/** The code of the page itself, written into it by the build. */
export const home = unpack($('[data-home]').dataset.home!);

/** The picture that stands for a link: an icon, or the logo of a product. */
export const iconOf = (el: Element) => $<Picture>('.disc > *, .logo > *', el);

export const code = (box: HTMLElement) => {
  const fly = living($<SVGSVGElement>('svg', box), home);
  const mark = logo($<SVGSVGElement>('.mark', box));
  /**
   * Flies to `board` with `middle` in it, on the way passing through the
   * picture `by`. Without a board the squares wait as the W.
   */
  return (board?: Board, middle?: Picture, by = middle) => {
    box.classList.toggle('idle', !board);
    if (!board || !middle) return fly(mark);
    const stops = [logo(by!), board].filter(({ on }) => on.length);
    fly(...stops);
    // A new middle each time, so that it pops in when the squares have settled.
    const disc = $('.disc', box);
    const next = disc.cloneNode() as HTMLElement;
    next.style.setProperty('--wait', stops.length > 1 ? '1s' : '0.3s');
    next.append(middle.cloneNode(true));
    disc.replaceWith(next);
  };
};
