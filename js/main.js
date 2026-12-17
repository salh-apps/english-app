// نقطة البداية: تسجيل الدخول + التنقل بين الشاشات
import config from '../config.js';
import { h, icon, button, toast } from './ui.js';
import * as store from './store.js';
import { stopSpeaking, stopListening } from './speech.js';
import { runStep } from './steps.js';
import * as screens from './screens.js';
import { talk } from './talk.js';
import { levelById } from '../data/curriculum.js';

const root = document.getElementById('app');
const nav = document.getElementById('nav');
let session = { ready: false, isAdmin: false };
let leave = [];
let navToken = 0;

const BASE_TABS = [['#/home', 'route', 'الطريق'], ['#/review', 'review', 'المراجعة'], ['#/mistakes', 'mistakes', 'أخطائي'], ['#/me', 'me', 'أنا']];
// المدرّس الذكي بيظهر بس لما يتفعّل في config.js وإحنا داخلين بحساب
const tabs = () => (config.tutor && session.cloud ? [BASE_TABS[0], ['#/talk', 'chat', 'المدرّس'], ...BASE_TABS.slice(1)] : BASE_TABS);

function drawNav(active) {
  const TABS = tabs();
  nav.hidden = !active;
  nav.style.gridTemplateColumns = `repeat(${TABS.length}, 1fr)`;
  nav.replaceChildren(...TABS.map(([href, ic, label]) => h('a', { href, 'aria-current': href === active ? 'page' : false }, icon(ic), h('span', {}, label))));
}

function route() {
  if (!session.ready) return;
  leave.forEach((fn) => { try { fn(); } catch { /* تجاهل */ } });
  leave = [];
  stopSpeaking();
  stopListening();
  document.querySelectorAll('.modal').forEach((m) => m.remove());
  const token = ++navToken;
  const ctx = { alive: () => token === navToken, onLeave: (fn) => leave.push(fn) };
  const [, page = 'home', a, b] = location.hash.split('/');

  if (!store.get().start && page !== 'admin') { drawNav(null); screens.chooseStart(root); return; }
  drawNav(tabs().find(([href]) => href === `#/${page}`)?.[0]);
  window.scrollTo(0, 0);

  if (page === 'start') screens.chooseStart(root);
  else if (page === 'level' && levelById(+a)) screens.levelScreen(root, levelById(+a));
  else if (page === 'step' && levelById(+a)) {
    if (!screens.unlocked(+a)) { location.hash = '#/home'; return; }
    runStep(root, levelById(+a), b, ctx);
  } else if (page === 'check') screens.checkpoint(root, a);
  else if (page === 'talk' && config.tutor && session.cloud) talk(root, session, ctx);
  else if (page === 'review') screens.review(root);
  else if (page === 'mistakes') screens.mistakes(root);
  else if (page === 'me') screens.me(root, session);
  else if (page === 'admin') screens.admin(root, session);
  else { drawNav('#/home'); screens.home(root); }
}

window.addEventListener('hashchange', route);

function message(title, text, ...actions) {
  drawNav(null);
  root.replaceChildren(h('div', { class: 'welcome' },
    h('img', { src: 'icons/icon-192.png', alt: '', width: '96', height: '96' }),
    h('h1', {}, title), h('p', {}, text), ...actions));
}

const start = () => { session.ready = true; route(); };

async function cloudStart() {
  message('لحظة واحدة', 'بنفتح التطبيق…');
  const { initCloud } = await import('./cloud.js');
  const cloud = await initCloud(config.firebase, { appCheckSiteKey: config.appCheckSiteKey });
  let stopWatch;
  let timer;
  let pending = false;

  const push = async () => {
    clearTimeout(timer);
    if (!pending || !session.uid) return;
    pending = false;
    try { await cloud.saveProgress(session.uid, store.get(), screens.summary()); } catch { pending = true; }
  };
  store.onChange(() => {
    if (!session.ready || !session.uid) return;
    pending = true;
    clearTimeout(timer);
    timer = setTimeout(push, 8000);
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(); });

  cloud.onUser(async (user) => {
    stopWatch?.();
    session = { ready: false, isAdmin: false };
    if (!user) {
      message('اتكلم إنجليزي', 'ادخل بحساب Google عشان تقدمك يتحفظ باسمك.', button('دخول بحساب Google', async () => {
        try { await cloud.signIn(); } catch (e) {
          toast(e.code === 'auth/unauthorized-domain' ? 'عنوان الموقع لسه مش متضاف في Firebase'
            : e.code === 'auth/popup-blocked' ? 'اسمح بالنوافذ المنبثقة وجرّب تاني' : 'الدخول ما تمش، جرّب تاني');
        }
      }));
      return;
    }
    try {
      await cloud.ensureProfile(user);
      const isAdmin = await cloud.isAdmin();
      let entered = false;
      stopWatch = cloud.watchProfile(user.uid, async (profile) => {
        const allowed = isAdmin || profile?.approved === true;
        if (!allowed) {
          entered = false;
          session.ready = false;
          message('مستني الموافقة', `سجلنا ${user.email}. أول ما صاحب التطبيق يوافق هتدخل على طول.`,
            button('تسجيل خروج', cloud.signOut, { kind: 'ghost' }));
          return;
        }
        if (entered) return;
        entered = true;
        store.useUser(user.uid);
        let remote;
        try {
          remote = await cloud.loadProgress(user.uid);
        } catch {
          entered = false;
          message('مش قادر أحمّل تقدمك', 'اتأكد من النت وجرّب تاني.', button('حاول تاني', () => location.reload()));
          return;
        }
        if (remote && remote.updatedAt > store.get().updatedAt) store.replace(remote);
        // صاحب التطبيق: اللي اتعلمه قبل تفعيل الحسابات يتنقل لحسابه
        else if (!remote && isAdmin && !store.get().updatedAt && store.peek('local').updatedAt) store.replace(store.peek('local'));
        session = { ready: false, isAdmin, cloud, uid: user.uid, name: user.displayName || user.email, signOut: async () => { await push(); await cloud.signOut(); } };
        start();
        pending = true;
        push();
      }, () => message('مش قادر أوصل للحساب', 'اتأكد من النت وجرّب تاني.', button('حاول تاني', () => location.reload())));
    } catch {
      message('مش قادر أوصل للحساب', 'اتأكد من النت، ولو المشكلة مستمرة راجع قواعد Firebase.', button('حاول تاني', () => location.reload()));
    }
  });
}

if (config.firebase) {
  cloudStart().catch(() => message('التطبيق ما فتحش', 'محتاج نت أول مرة. اتأكد من الاتصال وجرّب تاني.', button('حاول تاني', () => location.reload())));
} else {
  start();
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
