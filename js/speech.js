// النطق (الموبايل بيقرا) والمايك (الموبايل بيسمع) — من مميزات Chrome ومجانية
import { get } from './store.js';

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!Recognition;
export const canSpeak = 'speechSynthesis' in window;

let voices = [];
const loadVoices = () => { voices = canSpeak ? speechSynthesis.getVoices() : []; };
if (canSpeak) { loadVoices(); speechSynthesis.addEventListener?.('voiceschanged', loadVoices); }

export function say(text, { rate, pitch = 1 } = {}) {
  if (!canSpeak) return Promise.resolve();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  const v = voices.find((x) => x.lang === 'en-US') || voices.find((x) => x.lang?.startsWith('en'));
  if (v) u.voice = v;
  u.rate = rate || get().rate || 0.9;
  u.pitch = pitch;
  return new Promise((resolve) => {
    const done = () => { clearTimeout(timer); resolve(); };
    const timer = setTimeout(done, 1500 + text.length * 120);
    u.onend = done;
    u.onerror = done;
    speechSynthesis.speak(u);
  });
}

export function stopSpeaking() { if (canSpeak) speechSynthesis.cancel(); }

let active = null;
export function stopListening() { active?.abort(); active = null; }

// بيرجع قائمة بالاحتمالات اللي المتصفح سمعها
export function listen() {
  return new Promise((resolve, reject) => {
    if (!Recognition) return reject(new Error('unsupported'));
    stopSpeaking();
    stopListening();
    const r = new Recognition();
    active = r;
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 5;
    let got = null;
    r.onresult = (e) => { got = Array.from(e.results[0]).map((a) => a.transcript); };
    r.onerror = (e) => reject(new Error(e.error));
    r.onend = () => { active = null; got ? resolve(got) : reject(new Error('no-speech')); };
    r.start();
  });
}

const NUMS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const SHORT = { "don't": 'do not', "doesn't": 'does not', "i'm": 'i am', "it's": 'it is', "he's": 'he is', "she's": 'she is', "you're": 'you are', "that's": 'that is', "what's": 'what is' };

export function normalize(s) {
  return String(s).toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/(\d+):00/g, '$1')
    .replace(/\b\d+\b/g, (n) => NUMS[+n] ?? n)
    .replace(/\b[a-z]+'[a-z]+\b/g, (w) => SHORT[w] || w)
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// نسبة الكلمات اللي اتسمعت صح
export function similarity(target, heard) {
  const t = normalize(target).split(' ');
  const h = normalize(heard).split(' ');
  const pool = [...h];
  let hit = 0;
  for (const w of t) {
    const i = pool.indexOf(w);
    if (i >= 0) { hit += 1; pool.splice(i, 1); }
  }
  return hit / Math.max(t.length, h.length);
}

export const bestMatch = (target, alternatives) => alternatives
  .map((text) => ({ text, score: similarity(target, text) }))
  .sort((a, b) => b.score - a.score)[0];
