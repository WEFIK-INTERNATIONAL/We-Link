/** The code, big, to show to somebody. Tap links to choose what it opens. */
import { unpack } from '~/lib/qr-draw';
import { code, home, iconOf } from './code';
import { flash, write } from './copy';
import { $, addressOf, everything, host, list, picked, rows, site, titleOf } from './page';
import { view } from './view';

const { dialog, open, close } = view($('#show'));
const change = code($('.qr', dialog));
const [title, note] = dialog.querySelectorAll<HTMLElement>('.qr-text > *');

/* ---- What the code opens: the page, one link, a few links, or a contact ---- */

const choose = $('.choose', dialog);
const [all, contact] = choose.querySelectorAll<HTMLElement>('button');
const chips = new Map(
  rows.map((row) => {
    const chip = contact.cloneNode(true) as HTMLElement;
    $('.disc', chip).replaceChildren(iconOf(row).cloneNode(true));
    chip.lastElementChild!.textContent = row.dataset.name!.replace(' free', '');
    return [chip, row];
  }),
);
choose.append(...chips.keys());

let picks = [...picked];
let person = false;
let latest = 0;

const address = () => (picks.length > 1 ? addressOf(picks) : (picks[0]?.dataset.short ?? site));

const board = async () => {
  if (person) return unpack(dialog.dataset.card!);
  if (picks.length === 1) return unpack(picks[0].dataset.qr!);
  if (!picks.length) return home;
  const { encode } = await import('~/lib/qr');
  return unpack(encode(address()));
};

const caption = () => {
  const [row] = picks;
  if (person) return [$('[data-key=wa]').dataset.handle!, 'Scan to save our number'];
  if (picks.length > 1) return [titleOf(picks), `Opens just these ${picks.length}`];
  if (row) return [row.dataset.handle ?? row.dataset.name!, `Scan to open ${row.dataset.name}`];
  return [host, 'Scan to open this page'];
};

const update = async (tapped?: HTMLElement) => {
  const mine = ++latest;
  const next = await board().catch(() => {
    // Drawing a new code needs a file that is only fetched now. Without a
    // connection, go back to the code of the page.
    picks = [];
    return home;
  });
  if (mine !== latest) return;

  const middle = iconOf(person ? contact : picks.length === 1 ? picks[0] : all);
  change(next, middle, tapped ? iconOf(tapped) : middle);
  [title.textContent, note.textContent] = caption();
  title.style.setProperty('--n', String(title.textContent!.length));

  all.ariaPressed = String(!person && !picks.length);
  contact.ariaPressed = String(person);
  chips.forEach((row, chip) => (chip.ariaPressed = String(picks.includes(row))));
  dialog.classList.toggle('person', person);
};

choose.addEventListener('click', ({ target }) => {
  const chip = (target as Element).closest('button');
  if (!chip) return;
  const row = chips.get(chip);
  person = chip === contact && !person;
  const removed = row && picks.includes(row);
  picks = !row ? [] : removed ? picks.filter((pick) => pick !== row) : [...picks, row];
  update(removed ? undefined : chip);
});

/* ---- Sending it ---- */

const message = () => {
  const people = rows.filter((row) => ['wa', 'email'].includes(row.dataset.key!));
  const { rows: some, end } = person
    ? { rows: people, end: site }
    : picks.length
      ? { rows: picks, end: address() }
      : everything();
  return `WEFIK\n${list(some)}\n\n${end}`;
};

const whatsapp = $<HTMLAnchorElement>('[data-whatsapp]', dialog);
whatsapp.addEventListener('click', () => {
  whatsapp.href = `https://wa.me/?text=${encodeURIComponent(message())}`;
});

const copy = $('[data-address]', dialog);
copy.addEventListener('click', async () => {
  const text = address().replace('mailto:', '');
  flash(copy, await write(text), text);
});

const share = $('[data-share]', dialog);
share.hidden = !('share' in navigator);
// Rejects when the visitor closes the share menu. Nothing to do then.
share.addEventListener('click', () => navigator.share({ text: message() }).catch(() => {}));

/* ---- Blank tap cards. Only Chrome on Android can write them. ---- */

declare const NDEFReader: {
  new (): { write(message: object, options: { signal: AbortSignal }): Promise<void> };
};

const tap = $('[data-tap]', dialog);
let writing: AbortController | undefined;
tap.hidden = !('NDEFReader' in window);
tap.addEventListener('click', async () => {
  writing?.abort();
  writing = new AbortController();
  const { signal } = writing;
  tap.textContent = 'Hold a blank card to the back of your phone';
  try {
    await new NDEFReader().write({ records: [{ recordType: 'url', data: address() }] }, { signal });
    tap.textContent = 'Done. Tap the card with a phone to try it.';
    navigator.vibrate?.(30);
  } catch {
    if (!signal.aborted) tap.textContent = 'That did not work. Turn NFC on, or try another card.';
  }
});

/* ---- Tip the phone to somebody and the card turns to face them ---- */

/** Whether the phone is tipped away from its owner right now. */
let tipped = false;
/** Whether it was held up first. A phone lying on a table is being read, not shown. */
let held = false;
/** Whether that opened the view, so that tipping it back closes it again. */
let byTilt = false;
let since = 0;

const turn = (on?: boolean) => dialog.classList.toggle('turned', on);

const tilt = ({ beta, gamma, timeStamp }: DeviceOrientationEvent) => {
  // beta: 90 is upright, 0 is flat on a table, below 0 the top points away and down.
  if (beta === null || gamma === null || screen.orientation?.angle) return;
  if (!dialog.open && $('dialog[open]')) return;
  if (beta > 25) held = true;
  const away = beta < (dialog.open ? 8 : -12) && beta > -80 && Math.abs(gamma) < 40;
  const now = tipped ? beta < 25 : held && away;
  if (now === tipped) {
    since = 0;
    return;
  }
  // A quick shake is not a gesture.
  since ||= timeStamp;
  if (timeStamp - since < 200) return;
  since = 0;
  tipped = now;
  if (tipped && !dialog.open) {
    byTilt = true;
    show([innerWidth / 2, innerHeight]);
  }
  if (!tipped && byTilt) close();
  else turn(tipped);
};

// Some phones, such as iPhones, want the visitor to be asked. That happens
// when they tap "Turn it round", never out of the blue.
const sensor = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
const listen = () => window.addEventListener('deviceorientation', tilt);
const allowed = async () =>
  !sensor?.requestPermission ||
  (await navigator.permissions.query({ name: 'accelerometer' as PermissionName })).state === 'granted';
allowed().then((yes) => yes && listen(), () => {});

$('.turn', dialog).addEventListener('click', async () => {
  turn();
  navigator.vibrate?.(10);
  if ((await sensor?.requestPermission?.().catch(() => '')) === 'granted') listen();
});

/* ---- The screen stays on while somebody is scanning ---- */

let awake: WakeLockSentinel | undefined;
const stayAwake = async () => {
  const lock = await navigator.wakeLock?.request('screen').catch(() => undefined);
  awake?.release();
  awake = lock;
  if (!dialog.open) lock?.release();
};
document.addEventListener('visibilitychange', () => {
  if (dialog.open && document.visibilityState === 'visible') stayAwake();
});

/* ---- Opening and closing ---- */

const show = (at: Parameters<typeof open>[0]) => {
  held = false;
  open(at);
  stayAwake();
  update();
};

dialog.addEventListener('close', () => {
  turn(false);
  byTilt = false;
  awake?.release();
  writing?.abort();
  tap.textContent = tap.dataset.tap!;
});

for (const button of document.querySelectorAll('[data-show]')) button.addEventListener('click', () => show(button));

if (new URLSearchParams(location.search).has('show')) show($('.open-share'));
