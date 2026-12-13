// مصنع الأسئلة: نفس شكل السؤال يستخدم في التمارين والامتحانات والمراجعة
import { shuffle, sample } from './ui.js';
import { READY, levelById } from '../data/curriculum.js';

export const wordKey = (lv, en) => `w:${lv}:${en}`;

export function findWord(key) {
  const [, lv, en] = key.split(':');
  const level = levelById(+lv);
  const w = level?.words.find((x) => x[0] === en);
  return w ? { level, word: w } : null;
}

const others = (pool, answer, n = 3) => sample([...new Set(pool.filter((x) => x !== answer))], n);
const choice = (answer, pool, n) => shuffle([answer, ...others(pool, answer, n)]);

export function wordEnToAr(level, [en, ar, pic]) {
  return {
    type: 'mc', key: `q:${level.id}:ea:${en}`, wordKey: wordKey(level.id, en),
    ask: 'معناها إيه؟', prompt: en, say: en, answer: ar, options: choice(ar, level.words.map((w) => w[1])),
  };
}

export function wordArToEn(level, [en, ar, pic]) {
  return {
    type: 'mc', key: `q:${level.id}:ae:${en}`, wordKey: wordKey(level.id, en),
    ask: 'اختار الكلمة بالإنجليزي', prompt: ar, pic, answer: en, options: choice(en, level.words.map((w) => w[0])), sayAnswer: en,
  };
}

export function wordListen(level, [en]) {
  return {
    type: 'listen', key: `q:${level.id}:lw:${en}`, wordKey: wordKey(level.id, en),
    ask: 'اسمع واختار الكلمة', say: en, answer: en, options: choice(en, level.words.map((w) => w[0])),
  };
}

export function sentListen(level, [en, ar]) {
  return {
    type: 'listen', key: `q:${level.id}:ls:${en}`, ask: 'اسمع واختار المعنى', say: en, answer: ar,
    options: choice(ar, level.sentences.map((s) => s[1]), 2), sayAnswer: en,
  };
}

export const arrange = (level, [en, ar]) => ({
  type: 'arrange', key: `q:${level.id}:ar:${en}`, ask: 'رتّب الجملة', prompt: ar, answer: en, sayAnswer: en,
});

export const typeIt = (lv, en, ar, extra = {}) => ({
  type: 'type', key: `q:${lv}:ty:${en}`, ask: 'اكتبها بالإنجليزي', prompt: ar, answer: en, sayAnswer: en, ...extra,
});

export const speakIt = (lv, [en, ar]) => ({
  type: 'speak', key: `q:${lv}:sp:${en}`, ask: 'قولها بصوت واضح', prompt: en, sub: ar, say: en, answer: en,
});

export const grammarQ = (level, [prompt, options]) => ({
  type: 'mc', key: `q:${level.id}:gr:${prompt}`, ask: 'كمّل الفراغ', prompt, answer: options[0], options: shuffle(options),
});

export const pairQ = (lv, pair) => {
  const answer = pair[Math.floor(Math.random() * 2)];
  return { type: 'listen', key: `q:${lv}:pr:${pair.join('-')}:${answer}`, ask: 'سمعت أنهي كلمة؟', say: answer, answer, options: [...pair] };
};

// أسئلة التأسيس
export function foundationExam(f) {
  const letters = f.letters.map((l) => l[0]);
  const listenLetter = sample(f.letters, 10).map(([L]) => ({
    type: 'listen', key: `q:0:l:${L}`, ask: 'اسمع واختار الحرف', say: L, answer: L, options: choice(L, letters),
  }));
  const firstLetter = sample(f.letters.filter((l) => l[0] !== 'X' && l[0] !== 'P'), 6).map(([L, w, ar, pic]) => ({
    type: 'mc', key: `q:0:f:${w}`, ask: 'الكلمة دي بتبدأ بأنهي حرف؟', prompt: ar, pic, say: w, answer: L, options: choice(L, letters),
  }));
  const nums = f.numbers.map((n) => String(n[0]));
  const numbers = sample(f.numbers, 10).map(([n, word]) => ({
    type: 'listen', key: `q:0:n:${n}`, ask: 'سمعت رقم كام؟', say: word, answer: String(n), options: choice(String(n), nums),
  }));
  return shuffle([...listenLetter, ...firstLetter, ...numbers, ...f.video.pairs.map((p) => pairQ(0, p))]);
}

export const writeSet = (level) => level.sentences.filter((_, i) => i % 3 === 0).slice(0, 10);

// امتحان على ليفل أو أكتر
export function buildExam(levels, count) {
  const per = count / levels.length;
  const take = (ratio) => Math.max(1, Math.round(per * ratio));
  const out = [];
  for (const L of levels) {
    const words = shuffle(L.words);
    let i = 0;
    const next = (n) => words.slice(i, (i += n));
    out.push(...next(take(0.2)).map((w) => wordEnToAr(L, w)));
    out.push(...next(take(0.1)).map((w) => wordArToEn(L, w)));
    out.push(...next(take(0.125)).map((w) => wordListen(L, w)));
    out.push(...next(take(0.05)).map((w) => typeIt(L.id, w[0], w[1], { wordKey: wordKey(L.id, w[0]), pic: w[2] })));
    const sents = shuffle(L.sentences);
    let j = 0;
    const nextS = (n) => sents.slice(j, (j += n));
    out.push(...nextS(take(0.15)).map((s) => sentListen(L, s)));
    out.push(...nextS(take(0.125)).map((s) => arrange(L, s)));
    out.push(...nextS(take(0.05)).map((s) => typeIt(L.id, s[0], s[1])));
    out.push(...nextS(take(0.05)).map((s) => speakIt(L.id, s)));
    out.push(...sample(L.grammar.questions, take(0.15)).map((q) => grammarQ(L, q)));
  }
  return shuffle(out).slice(0, count);
}

export function reviewSet(keys) {
  return keys.map(findWord).filter(Boolean).map(({ level, word }) => {
    const make = sample([wordEnToAr, wordArToEn, wordListen], 1)[0];
    return make(level, word);
  });
}

export const totalWords = READY.reduce((n, l) => n + l.words.length, 0);
