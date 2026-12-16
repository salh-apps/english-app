// "الدفتر": كل تقدم المتعلم بيتحفظ هنا على الجهاز (وبعدين يتزامن مع Firebase لو متفعّل)
import { PASS } from '../data/rules.js';

const PREFIX = 'ea:progress:';
const DAY = 24 * 60 * 60 * 1000;
// صندوق المراجعة ← بعد كام يوم ترجع الكلمة
const INTERVALS = [0, 1, 3, 7, 14, 30];

export function emptyProgress() {
  return {
    v: 1, updatedAt: 0, start: null, rate: 0.9,
    steps: {}, exams: {}, idx: {}, words: {}, mistakes: {}, missions: {}, videos: {},
    answers: { right: 0, total: 0 },
  };
}

let userId = 'local';
let data = read(userId);
const listeners = new Set();

function read(id) {
  try {
    const raw = localStorage.getItem(PREFIX + id);
    if (raw) return { ...emptyProgress(), ...JSON.parse(raw) };
  } catch { /* تخزين المتصفح مش متاح */ }
  return emptyProgress();
}

function persist() {
  try { localStorage.setItem(PREFIX + userId, JSON.stringify(data)); } catch { /* ممتلئ أو ممنوع */ }
}

export function useUser(id) { userId = id; data = read(id); }
export const get = () => data;
export const peek = (id) => read(id);
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export function update(fn) {
  fn(data);
  data.updatedAt = Date.now();
  persist();
  listeners.forEach((l) => l(data));
}

export function replace(next) {
  data = { ...emptyProgress(), ...next };
  persist();
}

export const stepDone = (level, step) => !!data.steps[`${level}:${step}`];
export const markStep = (level, step) => update((d) => { d.steps[`${level}:${step}`] = Date.now(); });

export function learnWords(keys) {
  update((d) => keys.forEach((k) => { d.words[k] ||= { b: 1, due: Date.now() + DAY }; }));
}

export function recordAnswer(q, ok) {
  update((d) => {
    d.answers.total += 1;
    if (ok) d.answers.right += 1;
    const w = q.wordKey && d.words[q.wordKey];
    if (w) {
      w.b = ok ? Math.min(w.b + 1, INTERVALS.length - 1) : 1;
      w.due = ok ? Date.now() + INTERVALS[w.b] * DAY : Date.now();
    }
    if (!q.key) return;
    const m = d.mistakes[q.key];
    if (!ok) {
      d.mistakes[q.key] = { q, n: (m?.n || 0) + 1, streak: 0, at: Date.now() };
    } else if (m) {
      m.streak += 1;
      if (m.streak >= 2) delete d.mistakes[q.key]; // صح مرتين ورا بعض = اتثبتت
    }
  });
}

export function dueWords() {
  const now = Date.now();
  return Object.entries(data.words).filter(([, w]) => w.due <= now).map(([k]) => k);
}

export function weakWords(limit) {
  return Object.entries(data.words).sort((a, b) => a[1].b - b[1].b || a[1].due - b[1].due).slice(0, limit).map(([k]) => k);
}

export const examPassed = (key) => (data.exams[key]?.best || 0) >= PASS;

export function saveExam(key, score) {
  update((d) => {
    const e = d.exams[key] || { best: 0, tries: 0 };
    d.exams[key] = { best: Math.max(e.best, score), tries: e.tries + 1, last: score, at: Date.now() };
  });
}
