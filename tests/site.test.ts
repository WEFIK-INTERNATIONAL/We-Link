/** Run with `npm test`, which builds the site first. */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { redirects, site } from '../src/config/site.ts';

const read = (file: string) => readFileSync(`dist/${file}`, 'utf8');

test('nothing in the build uses another wefik.in address for this site', () => {
  const host = new URL(site.url).host;
  const known = [host, 'www.wefik.in', 'wefik.in'];
  const files = readdirSync('dist', { recursive: true, encoding: 'utf8' });
  for (const file of files.filter((f) => /\.(html|txt|xml|vcf|webmanifest)$/.test(f))) {
    for (const [, found] of read(file).matchAll(/https?:\/\/([\w.-]*wefik\.in)\b/g)) {
      assert.ok(known.includes(found), `${file} points to ${found}`);
    }
  }
  assert.match(read('index.html'), new RegExp(`og:image" content="${site.url}/og.png"`));
  assert.match(read('wefik.vcf'), new RegExp(`URL:${site.url}\r\n`));
});

test('every short link is a real redirect on Vercel', () => {
  const { routes } = JSON.parse(readFileSync('.vercel/output/config.json', 'utf8'));
  for (const [path, { status, destination }] of Object.entries(redirects)) {
    const route = routes.find((r: { src?: string }) => r.src && new RegExp(r.src).test(path) && r.src !== '^/.*$');
    assert.equal(route?.status, status, path);
    assert.equal(route?.headers?.Location, destination, path);
  }
});

test('addresses with several links open the page, others do not', () => {
  const [{ source, destination }] = JSON.parse(readFileSync('vercel.json', 'utf8')).rewrites;
  const rule = new RegExp(`^${source.replace(':links', '')}$`);
  assert.equal(destination, '/');
  for (const path of ['/ig+yt', '/ig+yt+wa', '/IG+YT']) assert.match(path, rule);
  for (const path of ['/', '/instagram', '/qr.png', '/nothing-here']) assert.doesNotMatch(path, rule);
});

test('the page works before any script runs', () => {
  const html = read('index.html');
  for (const [tag] of html.matchAll(/<script[^>]+src=[^>]*>/g)) assert.match(tag, /type="module"/, 'nothing may hold up the page');
  for (const { destination } of Object.values(redirects)) assert.ok(html.includes(`href="${destination}"`), destination);
});
