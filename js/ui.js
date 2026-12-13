// أدوات بناء "الشاشة"
import { ICONS } from './icons.js';
import { say, canListen, listen, bestMatch, stopListening } from './speech.js';

// لو إحنا أصلا على نفس العنوان، نعيد رسم الشاشة
export function go(hash) {
  if (location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = hash;
}

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c === false || c == null) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

// أي حتة إنجليزي جوه كلام عربي تتعزل، عشان ترتيب الكلام والعلامات ما يتلخبطش
export const mix = (text) => String(text).split(/([A-Za-z](?:[A-Za-z0-9' .,?!\/-]*[A-Za-z0-9?!'])?)/)
  .map((part, i) => (i % 2 ? h('bdi', { dir: 'ltr' }, part) : part));

export function icon(name, cls = '') {
  const span = document.createElement('span');
  span.className = `ic ${cls}`;
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
  return span;
}

export const button = (label, onclick, { kind = 'primary', ic, ...attrs } = {}) =>
  h('button', { type: 'button', class: `btn ${kind}`, onclick, ...attrs }, ic && icon(ic), h('span', {}, label));

export function speakButton(text, { big = false, slow = false, pitch } = {}) {
  const b = h('button', {
    type: 'button',
    class: `sound ${big ? 'big' : ''} ${slow ? 'slow' : ''}`,
    'aria-label': slow ? `اسمع ببطء: ${text}` : `اسمع: ${text}`,
    onclick: async (e) => {
      e.stopPropagation();
      b.classList.add('playing');
      await say(text, { rate: slow ? 0.6 : undefined, pitch });
      b.classList.remove('playing');
    },
  }, icon(slow ? 'slow' : 'sound'));
  return b;
}

// زر المايك: يقارن اللي اتقال بالجملة المطلوبة
export function micBox(target, onResult) {
  if (!canListen) return h('p', { class: 'hint' }, 'المايك مش متاح في المتصفح ده. قولها بصوت عالي، وجرّب Chrome.');
  const out = h('p', { class: 'heard', 'aria-live': 'polite' });
  const b = h('button', {
    type: 'button', class: 'mic',
    onclick: async () => {
      if (b.classList.contains('on')) { stopListening(); return; }
      b.classList.add('on');
      out.textContent = 'سامعك… اتكلم';
      try {
        const best = bestMatch(target, await listen());
        const ok = best.score >= 0.7;
        out.replaceChildren(
          h('span', { class: ok ? 'good' : 'bad' }, ok ? 'اتفهمت. ' : 'قرّبت، جرّب تاني. '),
          h('span', {}, 'سمعت: '), h('bdi', { dir: 'ltr' }, best.text),
        );
        onResult?.(ok, best);
      } catch (err) {
        out.textContent = err.message === 'not-allowed'
          ? 'المايك مقفول. افتح إذن المايك للموقع من إعدادات Chrome.'
          : err.message === 'network' ? 'المايك محتاج نت.' : 'ما سمعتش حاجة. دوس وجرّب تاني.';
      } finally {
        b.classList.remove('on');
      }
    },
  }, icon('mic'), h('span', {}, 'دوس واتكلم'));
  return h('div', { class: 'micbox' }, b, out);
}

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sample = (list, n) => shuffle(list).slice(0, n);

export const bar = (value, total) => h('div', { class: 'bar', role: 'progressbar', 'aria-valuenow': value, 'aria-valuemax': total },
  h('i', { style: `width:${total ? Math.round((value / total) * 100) : 0}%` }));

export const topbar = (title, backHash, extra) => h('header', { class: 'top' },
  backHash && h('a', { class: 'iconbtn', href: backHash, 'aria-label': 'رجوع' }, icon('back')),
  h('h1', {}, title), extra);

export function toast(msg) {
  document.querySelector('.toast')?.remove();
  const t = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 3500);
}

export function confirmBox(message, yesLabel) {
  return new Promise((resolve) => {
    const close = (v) => { wrap.remove(); resolve(v); };
    const wrap = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
      h('div', { class: 'box' }, h('p', {}, message),
        button(yesLabel, () => close(true)), button('إلغاء', () => close(false), { kind: 'ghost' })));
    document.body.append(wrap);
  });
}
