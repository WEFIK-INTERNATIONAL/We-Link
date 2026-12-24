/** What people type, and the link they should get first. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { examples, groups, key, words } from '../src/config/site.ts';
import { grant } from '../src/lib/wish.ts';

const links = groups.flatMap((g) => g.links);
const first = (wish: string) => grant(wish, links.map(words)).map((i) => links[i].name)[0];

const wishes: Record<string, string> = {
  // Names, short names and the first letters of a name
  instagram: 'Instagram', insta: 'Instagram', yt: 'YouTube', fb: 'Facebook', x: 'X', 'mail id': 'Email', contact: 'Book a free call', wha: 'WhatsApp', 'Our Work': 'Our work',
  // Typing mistakes, also in the address bar
  instgram: 'Instagram', instagarm: 'Instagram', linkdin: 'LinkedIn', watsap: 'WhatsApp', whatsap: 'WhatsApp', facbook: 'Facebook', yotube: 'YouTube', telegarm: 'Telegram', pintrest: 'Pinterest',
  // Whole sentences
  'I want to buy something': 'Store', 'show me your work': 'Our work', 'I want a job': 'Careers', 'do you have any jobs?': 'Careers',
  'I need software for my restaurant': 'ZuEat', 'billing for my shop': 'Tillivo', 'edit my videos': 'WeClip', 'attendance of my employees': 'WEFIK HRMS',
  'chatbot for my site': 'WeFu', 'I have an idea': 'Book a free call', 'how much does an app cost': 'Book a free call', 'wefik on instagram': 'Instagram', 'follow you': 'Instagram', software: 'All products',
  'I want to sell my products online': 'Book a free call',
};
for (const [wish, name] of Object.entries(wishes)) test(`"${wish}" finds ${name}`, () => assert.equal(first(wish), name));

test('nonsense and empty wishes find nothing', () => {
  for (const wish of ['', '   ', 'qqqqzz', '???', 'the', '🙂', 'I want to learn cooking']) assert.deepEqual(grant(wish, links.map(words)), [], wish);
});

test('every example wish finds something', () => {
  for (const wish of examples) assert.ok(first(wish), wish);
});

test('no two links share a name in addresses like /ig+yt', () => {
  const keys = links.map(key);
  assert.equal(new Set(keys).size, keys.length);
  for (const k of keys) assert.match(k, /^[a-z0-9]+$/);
});
