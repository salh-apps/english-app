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

const toks = (s) => new Set(s.toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean));
const sim = (a, b) => {
  const A = toks(a); const B = toks(b);
  let n = 0;
  A.forEach((x) => { if (B.has(x)) n += 1; });
  return n / Math.max(1, new Set([...A, ...B]).size);
};
const others = (pool, answer, n = 3) => sample([...new Set(pool.filter((x) => x !== answer))], n);
const choice = (answer, pool, n = 3) => shuffle([answer, ...others(pool, answer, n)]);

// جمل بعيدة عن الإجابة في المعنى، عشان ما يبقاش فيه أكتر من إجابة مقبولة
function farSentences(level, target, n) {
  const far = level.sentences.filter((s) => s[0] !== target && sim(s[0], target) < 0.5);
  return sample(far.length >= n ? far : level.sentences.filter((s) => s[0] !== target), n);
}

// ---------- كلمات ----------
export const wordEnToAr = (level, [en, ar]) => ({
  type: 'mc', key: `q:${level.id}:ea:${en}`, wordKey: wordKey(level.id, en),
  ask: 'معناها إيه؟', prompt: en, say: en, answer: ar, options: choice(ar, level.words.map((w) => w[1])),
});

export const wordArToEn = (level, [en, ar, pic]) => ({
  type: 'mc', key: `q:${level.id}:ae:${en}`, wordKey: wordKey(level.id, en),
  ask: 'اختار الكلمة بالإنجليزي', prompt: ar, pic, answer: en, options: choice(en, level.words.map((w) => w[0])), sayAnswer: en,
});

export const wordListen = (level, [en]) => ({
  type: 'listen', key: `q:${level.id}:lw:${en}`, wordKey: wordKey(level.id, en),
  ask: 'اسمع واختار الكلمة', say: en, answer: en, options: choice(en, level.words.map((w) => w[0])),
});

export const wordOpp = (level, [en, , , opp]) => {
  if (!opp) return null;
  const pool = level.words.filter((w) => w[0] !== en && w[0].toLowerCase() !== opp.toLowerCase() && w[3] !== en).map((w) => w[0]);
  return {
    type: 'mc', key: `q:${level.id}:op:${en}`, wordKey: wordKey(level.id, en),
    ask: 'اختار العكس', prompt: en, say: en, answer: opp, options: shuffle([opp, ...sample(pool, 3)]), sayAnswer: opp,
  };
};

export const dictWord = (level, [en]) => ({
  type: 'type', dictate: true, key: `q:${level.id}:dw:${en}`, wordKey: wordKey(level.id, en),
  ask: 'اسمع واكتب الكلمة', say: en, answer: en, sayAnswer: en,
});

// ---------- جمل ----------
export const sentListen = (level, [en, ar]) => ({
  type: 'listen', key: `q:${level.id}:ls:${en}`, ask: 'اسمع واختار المعنى', say: en, answer: ar,
  options: shuffle([ar, ...farSentences(level, en, 2).map((s) => s[1])]), sayAnswer: en,
});

export const sentArEn = (level, [en, ar]) => ({
  type: 'mc', key: `q:${level.id}:ae-s:${en}`, ask: 'اختار الترجمة الصح بالإنجليزي', prompt: ar, answer: en,
  options: shuffle([en, ...farSentences(level, en, 2).map((s) => s[0])]), sayAnswer: en,
});

export const arrange = (level, [en, ar]) => ({
  type: 'arrange', key: `q:${level.id}:ar:${en}`, ask: 'رتّب الجملة', prompt: ar, answer: en, sayAnswer: en,
});

export const typeIt = (lv, en, ar, extra = {}) => ({
  type: 'type', key: `q:${lv}:ty:${en}`, ask: 'اكتبها بالإنجليزي', prompt: ar, answer: en, sayAnswer: en, ...extra,
});

export const dictSent = (level, [en]) => ({
  type: 'type', dictate: true, key: `q:${level.id}:ds:${en}`, ask: 'اسمع واكتب الجملة', say: en, answer: en, sayAnswer: en,
});

export const speakIt = (lv, [en, ar]) => ({
  type: 'speak', key: `q:${lv}:sp:${en}`, ask: 'قولها بصوت واضح', prompt: en, sub: ar, say: en, answer: en,
});

// جملة ناقصة كلمة. الترجمة العربية بتحدد الكلمة الصح.
export function cloze(level, [en, ar]) {
  const known = new Map(level.words.filter((w) => !w[0].includes(' ') && w[0][0] === w[0][0].toLowerCase()).map((w) => [w[0], w[0]]));
  const parts = en.split(' ');
  const spots = parts.map((p, i) => [i, p.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '')])
    .filter(([, w]) => w.length > 1 && known.has(w.toLowerCase()));
  if (!spots.length) return null;
  const [i, w] = spots[Math.floor(Math.random() * spots.length)];
  const lower = w.toLowerCase();
  const cap = (x) => (w[0] === w[0].toUpperCase() ? x[0].toUpperCase() + x.slice(1) : x);
  const pool = [...known.keys()].filter((x) => x !== lower);
  const options = shuffle([w, ...sample(pool, 3).map(cap)]);
  const shown = parts.map((p, j) => (j === i ? p.replace(w, '___') : p)).join(' ');
  return {
    type: 'mc', key: `q:${level.id}:cz:${en}`, ask: 'كمّل الجملة', prompt: shown, sub: ar, answer: w, options, sayAnswer: en,
  };
}

export const grammarQ = (level, [prompt, options]) => ({
  type: 'mc', key: `q:${level.id}:gr:${prompt}`, ask: 'كمّل الفراغ', prompt, answer: options[0], options: shuffle(options),
});

export const chatQ = (level, ci, ti) => {
  const t = level.chats[ci].turns[ti];
  return {
    type: 'mc', key: `q:${level.id}:ch:${ci}:${ti}`, ask: 'رد على الجملة دي', prompt: t.them, say: t.them,
    answer: t.replies[0], options: shuffle(t.replies), sayAnswer: t.replies[0],
  };
};

export const dialogueQ = (level, i) => {
  const d = level.dialogueQ[i];
  return { type: 'mc', key: `q:${level.id}:dq:${i}`, ask: 'من الحوار', prompt: d.q, answer: d.options[0], options: shuffle(d.options) };
};

export const pairQ = (lv, pair) => {
  const answer = pair[Math.floor(Math.random() * 2)];
  return { type: 'listen', key: `q:${lv}:pr:${pair.join('-')}:${answer}`, ask: 'سمعت أنهي كلمة؟', say: answer, answer, options: [...pair] };
};

// ---------- التأسيس ----------
export function foundationExam(f) {
  const letters = f.letters.map((l) => l[0]);
  const listenLetter = sample(f.letters, 14).map(([L]) => ({
    type: 'listen', key: `q:0:l:${L}`, ask: 'اسمع واختار الحرف', say: L, answer: L, options: choice(L, letters),
  }));
  const firstLetter = sample(f.letters.filter((l) => l[0] !== 'X' && l[0] !== 'P'), 8).map(([L, w, ar, pic]) => ({
    type: 'mc', key: `q:0:f:${w}`, ask: 'الكلمة دي بتبدأ بأنهي حرف؟', prompt: ar, pic, say: w, answer: L, options: choice(L, letters),
  }));
  const typeLetter = sample(f.letters, 6).map(([, w]) => ({
    type: 'type', dictate: true, key: `q:0:tl:${w}`, ask: 'اسمع واكتب الكلمة', say: w, answer: w, sayAnswer: w,
  }));
  const nums = f.numbers.map((n) => String(n[0]));
  const numbers = sample(f.numbers, 14).map(([n, word]) => ({
    type: 'listen', key: `q:0:n:${n}`, ask: 'سمعت رقم كام؟', say: word, answer: String(n), options: choice(String(n), nums),
  }));
  const numWords = sample(f.numbers, 6).map(([n, word]) => ({
    type: 'mc', key: `q:0:nw:${n}`, ask: 'الرقم ده بالإنجليزي إيه؟', prompt: String(n), answer: word, options: choice(word, f.numbers.map((x) => x[1])), sayAnswer: word,
  }));
  return shuffle([...listenLetter, ...firstLetter, ...typeLetter, ...numbers, ...numWords, ...f.video.pairs.map((p) => pairQ(0, p))]);
}

// ---------- مجموعات التدريب والامتحان ----------
const cyc = (list) => {
  const a = shuffle(list);
  let i = 0;
  return () => (a.length ? a[i++ % a.length] : null);
};

// كل نوع سؤال: [نسبته من الامتحان، بيطلع السؤال إزاي]
function kinds(L) {
  const nextWord = cyc(L.words);
  const nextOpp = cyc(L.words.filter((w) => w[3]));
  const nextSent = cyc(L.sentences);
  const chatSpots = cyc(L.chats.flatMap((c, ci) => c.turns.map((_, ti) => [ci, ti])));
  const nextGq = cyc(L.grammar.questions);
  const nextDq = cyc(L.dialogueQ.map((_, i) => i));
  return [
    [0.09, () => wordEnToAr(L, nextWord())],
    [0.06, () => wordArToEn(L, nextWord())],
    [0.07, () => wordListen(L, nextWord())],
    [0.04, () => wordOpp(L, nextOpp() || nextWord())],
    [0.04, () => dictWord(L, nextWord())],
    [0.07, () => sentListen(L, nextSent())],
    [0.06, () => sentArEn(L, nextSent())],
    [0.08, () => cloze(L, nextSent())],
    [0.07, () => arrange(L, nextSent())],
    [0.05, () => dictSent(L, nextSent())],
    [0.04, () => typeIt(L.id, ...nextSent())],
    [0.03, () => speakIt(L.id, nextSent())],
    [0.16, () => grammarQ(L, nextGq())],
    [0.07, () => { const [ci, ti] = chatSpots(); return chatQ(L, ci, ti); }],
    [0.04, () => dialogueQ(L, nextDq())],
  ];
}

// امتحان على ليفل أو أكتر: أسئلة بكل الأشكال من كل جزء في الليفل
export function buildExam(levels, count) {
  const out = [];
  const seen = new Set();
  const take = (make, n) => {
    for (let made = 0, tries = 0; made < n && tries < n * 6; tries += 1) {
      const q = make();
      if (q && !seen.has(q.key)) { seen.add(q.key); out.push(q); made += 1; }
    }
  };
  const per = count / levels.length;
  const makers = levels.map((L) => ({ L, list: kinds(L) }));
  for (const { list } of makers) for (const [ratio, make] of list) take(make, Math.max(1, Math.round(per * ratio)));
  // لو الناتج أقل من المطلوب نكمله من أنواع أساسية
  const core = [0, 1, 2, 5, 6, 7, 12, 13];
  for (let guard = 0; out.length < count && guard < count * 8; guard += 1) {
    const { list } = makers[guard % makers.length];
    take(list[core[guard % core.length]][1], 1);
  }
  return shuffle(out).slice(0, count);
}

const pickMany = (L, plan) => {
  const k = kinds(L);
  const seen = new Set();
  const out = [];
  for (const [idx, n] of plan) {
    for (let made = 0, tries = 0; made < n && tries < n * 6; tries += 1) {
      const q = k[idx][1]();
      if (q && !seen.has(q.key)) { seen.add(q.key); out.push(q); made += 1; }
    }
  }
  return shuffle(out);
};

// تمرين بعد خطوة الكلمات
export const wordsQuiz = (L) => pickMany(L, [[0, 5], [1, 5], [2, 5], [4, 3], [3, 3]]);
// تمرين بعد خطوة الجمل
export const sentencesQuiz = (L) => pickMany(L, [[5, 4], [8, 4], [7, 4], [9, 3]]);
// الكتابة: ترجمة بالكيبورد + إملاء
export const writeSet = (L) => pickMany(L, [[10, 12], [9, 8]]);

export function reviewSet(keys) {
  return keys.map(findWord).filter(Boolean).map(({ level, word }) => {
    const make = sample([wordEnToAr, wordArToEn, wordListen, dictWord], 1)[0];
    return make(level, word);
  });
}

export const totalWords = READY.reduce((n, l) => n + l.words.length, 0);
