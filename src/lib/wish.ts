/** Finds the links a person means, from whatever they type. */

/** `names` are what a link is called. `about` is what it is for. */
export interface Words {
  names: string;
  about: string;
}

const small = new Set(
  'a an and any are at can do does for from get give have how i in is it me much my need of on or our please see show software some something the this to us want we wefik what where with you your'.split(' '),
);

const split = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

/** Letters to add, drop, change or swap to get from one word to the other. */
const mistakes = (a: string, b: string) => {
  const d = [...Array(a.length + 1)].map((_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) {
    d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + +(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
};

const match = (typed: string, word: string) => {
  if (word === typed) return 4;
  if (word.startsWith(typed)) return 3;
  if (word.length > 3 && typed.startsWith(word)) return 2;
  // Nobody gets the first letter wrong, and "cooking" is not "booking".
  return typed.length > 4 && typed[0] === word[0] && mistakes(typed, word) <= (typed.length > 5 ? 2 : 1) ? 1 : 0;
};

/** Places of the links that fit, best first. */
export const grant = (wish: string, links: Words[]) => {
  const typed = split(wish);
  // "in" is LinkedIn on its own, and a small word in "I want in".
  const said = typed.length > 1 ? typed.filter((w) => !small.has(w)) : typed;
  const best = (t: string, words: string) => Math.max(0, ...split(words).map((w) => match(t, w)));
  // "A chatbot for my site" is about a chatbot, so the first word counts most.
  const scores = links.map(({ names, about }) =>
    said.reduce((sum, t, i) => sum + Math.max(best(t, names) * 1.5, best(t, about)) * (i ? 0.6 : 1), 0),
  );
  const top = Math.max(...scores);
  return scores
    .map((score, i) => ({ score, i }))
    .filter(({ score }) => score && score >= top / 2)
    .sort((a, b) => b.score - a.score)
    .map(({ i }) => i);
};
