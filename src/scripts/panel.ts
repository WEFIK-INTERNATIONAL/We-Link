/** On a computer: point at a link and the code in the panel becomes that link. */
import { unpack } from '~/lib/qr-draw';
import { code, home, iconOf } from './code';
import { $, addressOf, host, picked, titleOf } from './page';

const panel = $('.panel');
const change = code($('.qr', panel));
const mark = $<SVGSVGElement>('.mark', panel);
const [title, note] = panel.querySelectorAll<HTMLElement>('.qr-text > *');
const pointing = matchMedia('(min-width: 1024px) and (hover: hover)').matches;

let own = home;
let address = host;
let hint = pointing ? 'Point at a link to get its code' : note.textContent!;
let on: HTMLElement | undefined;
let leave = 0;

const point = (row?: HTMLElement) => {
  if (row === on) return;
  on = row;
  change(row ? unpack(row.dataset.qr!) : own, row ? iconOf(row) : mark);
  caption();
};

const caption = () => {
  title.textContent = on ? (on.dataset.handle ?? on.dataset.name!) : address;
  title.style.setProperty('--n', String(title.textContent.length));
  note.textContent = on ? `Scan to open ${on.dataset.name}` : hint;
};
caption();

// An address like /ig+yt has a code of its own.
if (picked.length) {
  import('~/lib/qr').then(
    ({ encode }) => {
      own = unpack(encode(addressOf(picked)));
      address = titleOf(picked);
      if (!on) change(own, mark);
      caption();
    },
    () => {}, // No connection: the code of the whole page stays.
  );
}

// A first look at what it can do. Phones do not have this panel.
if (mark.getClientRects().length) setTimeout(() => on || change(own, mark), 700);

if (pointing) {
  const main = $('main');
  for (const type of ['pointerover', 'focusin'] as const) {
    main.addEventListener(type, ({ target }) => {
      const row = (target as Element).closest<HTMLElement>('.row');
      if (!row) return;
      clearTimeout(leave);
      point(row);
    });
  }
  main.addEventListener('pointerleave', () => {
    leave = window.setTimeout(point, 1500);
  });
}
