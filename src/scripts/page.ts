/** What every script on the page needs: the links, and how they become text. */

export const $ = <T extends Element = HTMLElement>(selector: string, within: ParentNode = document) =>
  within.querySelector<T>(selector)!;

export const rows = [...document.querySelectorAll<HTMLElement>('main .row')];

/** The links named in an address like /ig+yt. None on the page itself. */
export const picked = [...document.querySelectorAll<HTMLElement>('#picked .row')];

export const site = $('link[rel=canonical]').getAttribute('href')!;
export const host = new URL(site).host;

export const linkOf = (row: HTMLElement) => $<HTMLAnchorElement>('a', row).href;

export const linksShown = () => $<HTMLInputElement>('[name=show][value=link]').checked;

/** Exactly what the row shows: its handle, or its full address. */
export const value = (row: HTMLElement) =>
  (!linksShown() && row.dataset.handle) || linkOf(row).replace('mailto:', '');

export const list = (some: HTMLElement[]) => some.map((row) => `${row.dataset.name}: ${value(row)}`).join('\n');

/** One address that opens the page with just these links on it. */
export const addressOf = (some: HTMLElement[]) =>
  `${site}/${some.map((row) => row.dataset.key).join('+')}`;

/** That address as people read it. A long list is easier to count than to read. */
export const titleOf = (some: HTMLElement[]) => {
  const address = addressOf(some).replace('https://', '');
  return address.length > 40 ? `${some.length} links in one` : address;
};

/** Everything on the page, or everything that was picked for it. */
export const everything = () => {
  const visible = rows.filter((row) => row.offsetParent && (linksShown() || row.dataset.handle));
  return { rows: visible, end: `All links: ${site}` };
};

/** Tells screen readers. A view that covers the page has its own place for it. */
export const say = (text: string) => {
  $('dialog[open] [role=status], body:not(:has(dialog[open])) > [role=status]').textContent = text;
};
