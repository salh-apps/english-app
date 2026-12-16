// الشاشات الأساسية: الطريق، الليفل، المراجعة، أخطائي، أنا
import { h, icon, button, topbar, bar, toast, confirmBox, sample, go } from './ui.js';
import { get, update, replace, emptyProgress, stepDone, examPassed, dueWords, weakWords } from './store.js';
import { runSession } from './runner.js';
import { stepsFor, levelPassed, examResult } from './steps.js';
import * as Q from './questions.js';
import { STAGES, READY, FOUNDATION, PLAN, TOTAL, EXAM_SIZE, PASS, stageOf, checkpointsAfter } from '../data/curriculum.js';
import { pct } from '../data/rules.js';

// أول ليفل بيبدأ منه المتعلم (حسب المستوى اللي اختاره)
export const startAt = () => get().startAt || 1;

// الليفل مفتوح لو اللي قبله اتعدّى. وأي ليفل قبل نقطة البداية مفتوح للمراجعة.
export function unlocked(id) {
  if (id === 0) return true;
  if (id <= startAt()) return id !== 1 || get().start !== 'foundation' || levelPassed(FOUNDATION);
  const prev = READY.find((l) => l.id === id - 1);
  return !!prev && levelPassed(prev);
}

// الامتحان التراكمي بيتفتح لما كل ليفلاته (من نقطة البداية) تتعدّى
const rangeLevels = (c) => READY.filter((l) => l.id >= c.from && l.id <= c.to);
const checkpointReady = (c) => rangeLevels(c).length === c.to - c.from + 1
  && rangeLevels(c).filter((l) => l.id >= startAt()).every(levelPassed);

export function stats() {
  const d = get();
  return {
    words: Object.keys(d.words).length,
    strong: Object.values(d.words).filter((w) => w.b >= 3).length,
    due: dueWords().length,
    mistakes: Object.keys(d.mistakes).length,
    passed: READY.filter(levelPassed).length,
    accuracy: d.answers.total ? Math.round((d.answers.right / d.answers.total) * 100) : 0,
    current: READY.find((l) => l.id >= startAt() && !levelPassed(l))?.id ?? READY.length + 1,
  };
}

export function chooseStart(root) {
  const pick = (start, at = 1) => { update((d) => { d.start = start; d.startAt = at; }); go('#/home'); };
  const card = (title, range, can, onclick, soon) => h('button', { type: 'button', class: `startcard ${soon ? 'soon' : ''}`, onclick },
    h('strong', {}, title), h('span', { class: 'range' }, range), h('span', {}, can));
  root.replaceChildren(
    topbar('تبدأ منين؟'),
    h('p', { class: 'lead' }, 'اقرا كل مستوى واختار اللي يشبهك. تقدر تغيّره بعدين.'),
    h('div', { class: 'stack' },
      card('من الصفر', 'التأسيس ثم ليفل 1', 'لسه مش بتقرا الحروف الإنجليزي كويس.', () => pick('foundation')),
      STAGES.map((s) => card(s.name, `ليفل ${s.from} - ${s.to}`, s.can, () => pick('level', s.from)))));
}

function station({ href, mark, title, sub, state }) {
  const inner = [h('span', { class: 'dot' }, mark), h('span', { class: 'label' }, h('strong', {}, title), h('small', {}, sub))];
  return state === 'locked' || state === 'soon'
    ? h('li', { class: state }, h('div', { class: 'station' }, inner))
    : h('li', { class: state }, h('a', { class: 'station', href }, inner));
}

export function home(root) {
  const s = stats();
  const current = get().start === 'foundation' && !levelPassed(FOUNDATION)
    ? FOUNDATION : READY.find((l) => l.id >= startAt() && !levelPassed(l) && unlocked(l.id));
  const next = current && stepsFor(current).find(([id]) => !stepDone(current.id, id));

  const items = [station({
    href: '#/level/0', mark: icon('abc'), title: 'التأسيس', sub: 'الحروف والأصوات والأرقام',
    state: levelPassed(FOUNDATION) ? 'done' : current === FOUNDATION ? 'now' : 'open',
  })];
  for (const L of READY) {
    const stage = stageOf(L.id);
    if (stage && stage.from === L.id) {
      items.push(h('li', { class: 'stagehead' }, h('strong', {}, `المرحلة ${stage.n}: ${stage.name}`), h('small', {}, `ليفل ${stage.from} إلى ${stage.to}`)));
    }
    const open = unlocked(L.id);
    items.push(station({
      href: `#/level/${L.id}`, mark: levelPassed(L) ? icon('check') : open ? L.id : icon('lock'),
      title: L.title, sub: `ليفل ${L.id}`,
      state: levelPassed(L) ? 'done' : L === current ? 'now' : open ? 'open' : 'locked',
    }));
    for (const c of checkpointsAfter(L.id).filter((x) => x.from >= startAt())) {
      const ready = checkpointReady(c);
      items.push(station({
        href: `#/check/${c.key}`, mark: icon('flag'), title: `امتحان تراكمي من ${c.from} لـ ${c.to}`, sub: `${c.count} سؤال`,
        state: examPassed(c.key) ? 'done gate' : ready ? 'open gate' : 'locked gate',
      }));
    }
  }
  const built = new Set(READY.map((l) => l.id));
  const comingNext = Array.from({ length: TOTAL }, (_, i) => i + 1).filter((n) => !built.has(n)).slice(0, 6);
  for (const n of comingNext) items.push(station({ mark: n, title: PLAN[n - 1], sub: 'قريبا', state: 'soon' }));

  root.replaceChildren(...[
    h('header', { class: 'hero' },
      h('h1', {}, current ? current.title : READY.length >= TOTAL ? 'خلصت كل الليفلات' : 'خلصت كل الليفلات الجاهزة'),
      h('p', {}, current ? current.goal : READY.length >= TOTAL ? 'راجع كلماتك وأخطاءك، وكرر الامتحانات التراكمية.' : 'راجع كلماتك وأخطاءك لحد ما الليفلات الجاية تنزل.'),
      current && button(next ? `كمّل: ${next[2]}` : 'ادخل الامتحان', () => {
        go(`#/step/${current.id}/${next ? next[0] : 'exam'}`);
      }, { kind: 'accent', ic: 'play' })),
    h('div', { class: 'stats' },
      h('a', { href: '#/review' }, h('strong', {}, s.words), h('span', {}, 'كلمة اتعلمتها')),
      h('a', { href: '#/review' }, h('strong', {}, s.due), h('span', {}, 'للمراجعة')),
      h('a', { href: '#/mistakes' }, h('strong', {}, s.mistakes), h('span', {}, 'في أخطائي'))),
    h('ol', { class: 'route' }, items),
    READY.length < TOTAL && h('p', { class: 'lead center' }, `الخطة ${TOTAL} ليفل، والباقي بينزل على دفعات.`),
  ].filter(Boolean));
  root.querySelector('.route .now')?.scrollIntoView({ block: 'center' });
}

export function levelScreen(root, level) {
  if (!unlocked(level.id)) { toast('عدّي الليفل اللي قبله الأول'); go('#/home'); return; }
  const steps = stepsFor(level);
  const done = steps.filter(([id]) => stepDone(level.id, id)).length;
  const allDone = done === steps.length;
  const passed = levelPassed(level);
  let nextFound = false;
  root.replaceChildren(
    topbar(level.id === 0 ? 'التأسيس' : `ليفل ${level.id}: ${level.title}`, '#/home'),
    h('p', { class: 'lead' }, level.goal),
    bar(done, steps.length),
    h('ol', { class: 'steps' }, steps.map(([id, ic, title, sub]) => {
      const ok = stepDone(level.id, id);
      const now = !ok && !nextFound;
      if (now) nextFound = true;
      return h('li', { class: ok ? 'done' : now ? 'now' : '' },
        h('a', { href: `#/step/${level.id}/${id}` }, icon(ic, 'lead-ic'),
          h('span', { class: 'label' }, h('strong', {}, title), h('small', {}, sub)),
          icon(ok ? 'check' : 'chevron')));
    })),
    h('div', { class: 'card examcard' },
      h('h2', {}, passed ? 'الليفل ده اتعدّى' : 'امتحان الليفل'),
      h('p', {}, level.id === 0 ? `استماع وحروف وأرقام. النجاح من ${pct(PASS)}.` : `${EXAM_SIZE} سؤال بأشكال مختلفة: كلمات واستماع وقاعدة وكتابة. النجاح من ${pct(PASS)}.`),
      examPassed(`L${level.id}`) && !passed && h('p', { class: 'note' }, 'نجحت في الامتحان، فاضلك فيديو النطق.'),
      button(allDone ? 'ادخل الامتحان' : 'عارف الليفل ده؟ امتحن على طول', () => { go(`#/step/${level.id}/exam`); }, { kind: allDone ? 'primary' : 'ghost', ic: 'exam' })));
}

export function checkpoint(root, key) {
  const c = Array.from({ length: TOTAL / 5 }, (_, i) => checkpointsAfter((i + 1) * 5)).flat().find((x) => x.key === key);
  const levels = c ? rangeLevels(c) : [];
  if (!c || !checkpointReady(c)) { toast('عدّي الليفلات دي الأول'); go('#/home'); return; }
  runSession({
    root, mode: 'exam', exitHash: '#/home', questions: Q.buildExam(levels, c.count),
    onDone: (r) => examResult(root, { key: c.key, ...r, backHash: '#/home' }),
  });
}

export function review(root) {
  const due = dueWords();
  const s = stats();
  const start = (keys) => runSession({
    root, exitHash: '#/review', questions: Q.reviewSet(keys),
    onDone: (r) => {
      root.replaceChildren(h('div', { class: 'finish' }, h('div', { class: 'stamp' }, icon('check')),
        h('h2', {}, 'خلصت المراجعة'), h('p', {}, `${r.right} صح من ${r.total} من أول مرة.`),
        button('رجوع للطريق', () => { go('#/home'); })));
    },
  });
  root.replaceChildren(...[
    topbar('المراجعة'),
    s.words === 0
      ? h('p', { class: 'empty' }, 'لسه مفيش كلمات. خلّص خطوة "الكلمات" في أي ليفل وهتظهر هنا.')
      : h('div', { class: 'card center' },
        h('p', { class: 'score' }, due.length),
        h('p', {}, due.length ? 'كلمة وقت مراجعتها دلوقتي' : 'مفيش حاجة مستحقة. لو حابب، راجع أضعف كلماتك.'),
        button(due.length ? 'ابدأ المراجعة' : 'راجع الأضعف', () => start(due.length ? sample(due, 20) : weakWords(15)))),
    s.words > 0 && h('p', { class: 'lead center' }, `${s.strong} كلمة اتثبتت من ${s.words}. الكلمة اللي تجيبها صح ترجعلك على فترات أبعد.`),
  ].filter(Boolean));
}

export function mistakes(root) {
  const list = Object.values(get().mistakes).sort((a, b) => b.n - a.n || b.at - a.at);
  root.replaceChildren(...[
    topbar('أخطائي'),
    list.length === 0
      ? h('p', { class: 'empty' }, 'مفيش أخطاء متسجلة. أي سؤال تغلط فيه هيتحفظ هنا لحد ما تجيبه صح مرتين.')
      : h('p', { class: 'lead' }, `${list.length} سؤال. اللي تجيبه صح مرتين يتشال.`),
    list.length > 0 && button('اتمرّن على أخطائي', () => runSession({
      root, exitHash: '#/mistakes', questions: list.slice(0, 20).map((m) => ({ ...m.q })),
      onDone: () => { go('#/home'); setTimeout(() => toast('خلصت تمرين الأخطاء'), 100); },
    })),
    h('ul', { class: 'mistakes' }, list.slice(0, 50).map((m) => h('li', {},
      h('span', { dir: 'auto' }, m.q.prompt || m.q.say || m.q.ask),
      h('bdi', { class: 'good' }, m.q.answer),
      h('small', {}, `غلط ${m.n}`)))),
  ].filter(Boolean));
}

export function me(root, session) {
  const s = stats();
  const d = get();
  const rateBtn = (label, value) => button(label, () => { update((x) => { x.rate = value; }); me(root, session); }, { kind: Math.abs(d.rate - value) < 0.01 ? 'primary' : 'ghost' });

  const backup = () => {
    const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(get())], { type: 'application/json' })), download: 'english-progress.json' });
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const file = h('input', {
    type: 'file', accept: 'application/json', hidden: true,
    onchange: async (e) => {
      try {
        const obj = JSON.parse(await e.target.files[0].text());
        if (obj?.v !== 1) throw new Error('bad');
        replace({ ...obj, updatedAt: Date.now() });
        update(() => {});
        toast('رجّعنا تقدمك');
        me(root, session);
      } catch { toast('الملف ده مش نسخة من التطبيق'); }
    },
  });

  root.replaceChildren(...[
    topbar('أنا'),
    session.name && h('p', { class: 'lead' }, session.name),
    h('div', { class: 'stats' },
      h('div', {}, h('strong', {}, s.passed), h('span', {}, 'ليفل اتعدّى')),
      h('div', {}, h('strong', {}, s.words), h('span', {}, 'كلمة')),
      h('div', {}, h('strong', {}, `${s.accuracy}%`), h('span', {}, 'إجابات صح'))),
    session.isAdmin && h('a', { class: 'btn primary', href: '#/admin' }, icon('users'), h('span', {}, 'متابعة المتعلمين')),
    h('div', { class: 'card' }, h('h2', {}, 'سرعة النطق'), h('div', { class: 'row' }, rateBtn('بطيء', 0.7), rateBtn('عادي', 0.9), rateBtn('سريع', 1.05))),
    h('div', { class: 'card' }, h('h2', {}, 'الإعدادات'),
      button('غيّر مستوى البداية', () => { go('#/start'); }, { kind: 'ghost' }),
      button('نزّل نسخة احتياطية', backup, { kind: 'ghost' }),
      button('رجّع نسخة احتياطية', () => file.click(), { kind: 'ghost' }), file,
      button('امسح تقدمي وابدأ من الأول', async () => {
        if (!await confirmBox('هيتمسح كل تقدمك وكلماتك. متأكد؟', 'امسح تقدمي')) return;
        replace(emptyProgress());
        update(() => {});
        go('#/start');
      }, { kind: 'ghost danger' }),
      session.signOut && button('تسجيل خروج', session.signOut, { kind: 'ghost' })),
  ].filter(Boolean));
}

export async function admin(root, session) {
  if (!session.isAdmin) { go('#/home'); return; }
  root.replaceChildren(topbar('متابعة المتعلمين', '#/me'), h('p', { class: 'lead' }, 'بنحمّل…'));
  let users;
  try { users = await session.cloud.listUsers(); } catch { root.lastChild.textContent = 'معرفتش أحمّل القائمة. اتأكد من النت وقواعد Firebase.'; return; }
  const when = (t) => (t ? new Date(t).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' }) : 'لسه');
  root.replaceChildren(...[
    topbar('متابعة المتعلمين', '#/me'),
    h('p', { class: 'lead' }, `${users.length} حساب. ${users.filter((u) => !u.approved && u.uid !== session.uid).length} مستني موافقتك.`),
    h('div', { class: 'stack' }, users.map((u) => {
      const sum = u.summary || {};
      const mine = u.uid === session.uid;
      return h('article', { class: 'card user' },
        h('h2', {}, u.name || u.email), h('p', { class: 'muted', dir: 'ltr' }, u.email),
        h('p', {}, `آخر دخول: ${when(u.lastSeen)}`),
        u.summary && h('p', {}, `ليفل ${sum.current} | ${sum.words} كلمة | ${sum.accuracy}% صح | ${sum.mistakes} خطأ`),
        sum.exams?.length > 0 && h('p', {}, 'الامتحانات: ', sum.exams.map((e) => `${e.key.replace('L', 'ليفل ').replace(/^c\d+-/, 'تراكمي ')} (${Math.round(e.best * 100)}%)`).join('، ')),
        sum.missions?.length > 0 && h('details', {}, h('summary', {}, 'اللي كتبه في المهمات'), sum.missions.map((m) => h('p', { dir: 'auto' }, `ليفل ${m.level}: ${m.text}`))),
        !mine && button(u.approved ? 'إيقاف الدخول' : 'وافق عليه', async () => {
          try { await session.cloud.setApproved(u.uid, !u.approved); admin(root, session); } catch { toast('ما اتحفظش، جرّب تاني'); }
        }, { kind: u.approved ? 'ghost danger' : 'primary' }));
    })),
  ].filter(Boolean));
}

// ملخص صغير يشوفه المشرف
export function summary() {
  const s = stats();
  const d = get();
  return {
    current: s.current, words: s.words, accuracy: s.accuracy, mistakes: s.mistakes, passed: s.passed,
    exams: Object.entries(d.exams).map(([key, e]) => ({ key, best: e.best })),
    missions: Object.entries(d.missions).map(([level, m]) => ({ level, text: m.text.slice(0, 500) })),
  };
}
