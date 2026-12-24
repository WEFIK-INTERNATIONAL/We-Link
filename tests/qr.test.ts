/** The squares may fly anywhere on the way, but a code must end up exact. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { encode } from '../src/lib/qr.ts';
import { draw, flight, unpack } from '../src/lib/qr-draw.ts';

const one = unpack(encode('https://links.wefik.in/instagram'));
const many = unpack(encode('https://links.wefik.in/ig+in+x+yt+fb+th+tg+dc+web+shop+wa+email'));

test('a single link keeps the small code, more links get a bigger one', () => {
  assert.equal(one.size, 29);
  assert.ok(many.size > 29 && many.size < 50, `${many.size}`);
});

test('every flight lands on the code, whatever the sizes', () => {
  for (const [from, to] of [[one, many], [many, one], [one, one]]) {
    const spots = (d: string) => [...new Set(d.split('z'))].sort().join();
    assert.equal(spots(draw(flight(from, to)(1))), spots(draw(to)));
  }
});

test('the middle is free for the logo', () => {
  for (const { size, on } of [one, many]) {
    const half = size * 0.095;
    assert.ok(!on.some(([x, y]) => Math.hypot(x - size / 2, y - size / 2) < half), `${size}`);
  }
});
