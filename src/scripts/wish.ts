/** "What do you wish for?" Type anything, get the link. Ideas go to a person. */
import { unpack } from '~/lib/qr-draw';
import { grant } from '~/lib/wish';
import { code, iconOf } from './code';
import { $, rows, say } from './page';
import { view } from './view';

const { dialog, open, stir } = view($('#wish'));
const field = $<HTMLTextAreaElement>('textarea', dialog);
const answers = $('.answers', dialog);
const ask = $('.ask', dialog);
const chat = $<HTMLAnchorElement>('a', ask);
const start = chat.href;
const change = code($('.qr', dialog));

const words = rows.map(({ dataset }) => ({ names: dataset.names!, about: dataset.about! }));
const copies = new Map(rows.map((row) => [row, row.cloneNode(true) as HTMLElement]));
const call = rows.find((row) => row.classList.contains('call'))!;

let best: HTMLElement | undefined;
let quiet = 0;

/** Older iPhones do not make the field higher by themselves. */
const grow = () => {
  if (CSS.supports('field-sizing', 'content')) return;
  field.style.height = '0';
  field.style.height = `${field.scrollHeight}px`;
};

const answer = () => {
  const wish = field.value.trim();
  const found = grant(wish, words).slice(0, 3).map((i) => rows[i]);
  dialog.classList.toggle('asked', !!wish);
  grow();
  stir();

  // A name needs no person. A sentence may be an idea.
  $('.big', ask).textContent = `“${wish}”`;
  chat.href = `${start}?text=${encodeURIComponent(`Hi WEFIK! ${wish}`)}`;
  const next = found.map((row) => copies.get(row)!);
  if (wish && !next.length) next.push(ask, copies.get(call)!);
  else if (wish.includes(' ')) next.push(ask);

  const before = new Set(answers.children);
  next.forEach((row, i) => {
    row.style.setProperty('--i', String(i));
    row.classList.toggle('stay', before.has(row));
  });
  answers.replaceChildren(...next);

  if (found[0] !== best) {
    best = found[0];
    dialog.classList.toggle('found', !!best);
    if (best) change(unpack(best.dataset.qr!), iconOf(best));
    else change();
  }
  // Said once, when the typing stops.
  const first = next[0]?.dataset.name ?? 'Send it to our team on WhatsApp';
  clearTimeout(quiet);
  quiet = window.setTimeout(
    () => say(wish && `${next.length === 1 ? 'One answer' : `${next.length} answers, first`}: ${first}`),
    600,
  );
};

field.addEventListener('input', answer);
field.addEventListener('beforeinput', (event) => {
  if (event.inputType !== 'insertLineBreak') return;
  event.preventDefault();
  answers.querySelector('a')?.click();
});

$('.try', dialog).addEventListener('click', ({ target }) => {
  if (!(target instanceof HTMLButtonElement)) return;
  field.value = target.textContent!.trim();
  answer();
});

const wish = (at: Element) => {
  field.value = '';
  answer();
  change();
  open(at);
  grow();
  field.focus();
};

for (const lamp of document.querySelectorAll<HTMLElement>('.lamp')) {
  lamp.addEventListener('click', () => wish(lamp));

  // Rub the W like a lamp. A tap does the same.
  const w = $('.mark', lamp).parentElement!;
  let rubbed = 0;
  let last: PointerEvent | undefined;
  const glow = (to: number) => w.style.setProperty('--rub', String((rubbed = to) / 600));
  const rest = () => {
    last = undefined;
    glow(0);
  };
  w.addEventListener('pointermove', (at) => {
    if (last) glow(rubbed + Math.hypot(at.clientX - last.clientX, at.clientY - last.clientY));
    last = at;
    if (rubbed < 600) return;
    rest();
    wish(lamp);
  });
  w.addEventListener('pointerleave', rest);
}

// On a computer there is nothing to click: just type. Not while somebody moves
// from button to button with the Tab key, where a letter may mean something else.
let tabbing = false;
document.addEventListener('pointerdown', () => (tabbing = false));
document.addEventListener('keydown', ({ key, ctrlKey, metaKey, altKey }) => {
  if (key === 'Tab') tabbing = true;
  if (tabbing || key.length > 1 || key === ' ' || ctrlKey || metaKey || altKey || $('dialog[open]')) return;
  const lamp = [...document.querySelectorAll('.lamp')].find((el) => el.getClientRects().length);
  if (lamp) wish(lamp);
});

if (new URLSearchParams(location.search).has('wish')) wish($('.lamp'));
