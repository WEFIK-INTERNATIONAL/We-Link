/** Copy buttons: one link, one section, or everything. */
import { $, everything, linkOf, list, rows, say, value } from './page';

/** The same list for apps that can show links, such as mail and documents. */
const rich = (some: HTMLElement[]) => {
  const box = document.createElement('div');
  for (const row of some) {
    const line = document.createElement('div');
    const link = document.createElement('a');
    link.href = linkOf(row);
    link.textContent = value(row);
    line.append(`${row.dataset.name}: `, link);
    box.append(line);
  }
  return box.innerHTML;
};

/** With `some` links, every app gets the version it can show. */
export const write = async (text: string, some?: HTMLElement[]) => {
  try {
    if (some && 'ClipboardItem' in window) {
      const as = (type: string, body: string) => ({ [type]: new Blob([body], { type }) });
      await navigator.clipboard.write([
        new ClipboardItem({ ...as('text/plain', text), ...as('text/html', rich(some)) }),
      ]);
    } else {
      await navigator.clipboard.writeText(text);
    }
    return true;
  } catch {
    // Browsers inside other apps often block the lines above.
    const box = document.createElement('textarea');
    box.value = text;
    box.readOnly = true;
    box.style.cssText = 'position:fixed;top:0;opacity:0';
    // Behind an open view nothing can be selected.
    ($('dialog[open]') ?? document.body).append(box);
    box.select();
    box.setSelectionRange(0, text.length);
    const done = document.execCommand('copy');
    box.remove();
    return done;
  }
};

let clear = 0;

/** Shows the result on whatever was tapped, for a moment. */
export const flash = (el: HTMLElement, done: boolean, text: string) => {
  document.querySelectorAll('[data-state]').forEach((old) => old.removeAttribute('data-state'));
  el.dataset.state = done ? 'done' : 'failed';
  if (done) navigator.vibrate?.(10);
  say(done ? `Copied ${text}` : 'Could not copy. Press and hold the link instead.');
  clearTimeout(clear);
  clear = window.setTimeout(() => {
    el.removeAttribute('data-state');
    say('');
  }, 1800);
};

document.addEventListener('click', async ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-copy]');
  if (!button) return;
  const row = button.closest<HTMLElement>('.row');
  if (row) return flash(row, await write(value(row)), value(row));

  const section = button.closest('section');
  const { rows: some, end } = section
    ? { rows: rows.filter((r) => section.contains(r) && r.offsetParent), end: '' }
    : everything();
  const text = section ? list(some) : `WEFIK\n${list(some)}\n\n${end}`;
  flash(button, await write(text, some), 'the list');
});
