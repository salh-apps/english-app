// خطوات الليفل: استماع ← كلمات ← قاعدة ← جمل ← محادثة ← كتابة ← نطق ← مهمة ← امتحان
import { h, icon, button, speakButton, micBox, shuffle, sample, bar, topbar, toast, go, mix } from './ui.js';
import { say, stopSpeaking } from './speech.js';
import { get, update, markStep, stepDone, learnWords, recordAnswer, saveExam, examPassed } from './store.js';
import { runSession } from './runner.js';
import * as Q from './questions.js';
import { PASS, EXAM_SIZE } from '../data/curriculum.js';
import { pct } from '../data/rules.js';

const STEP_INFO = {
  listen: ['listen', 'ear', 'استماع', 'حوار، اسمعه قبل ما تقراه'],
  words: ['words', 'words', 'الكلمات', 'بالصورة والنطق وعكسها'],
  grammar: ['grammar', 'grammar', 'القاعدة', 'بكلمات إنت عارفها'],
  sentences: ['sentences', 'sentences', 'الجمل', 'اسمع وردد وبعدها تمرين'],
  chat: ['chat', 'chat', 'المحادثة', 'محادثات ترد فيها'],
  write: ['write', 'write', 'الكتابة', 'ترجمة وإملاء بالكيبورد'],
  video: ['video', 'video', 'النطق', 'فيديو وبعده تدريب ودن'],
  ears: ['ears', 'soundwave', 'تدريب الودن', 'فرّق بين أصوات متشابهة'],
  mission: ['mission', 'mission', 'مهمة برّه التطبيق', 'طبّق وارجع احكي'],
};
// الفيديو للليفلات اللي ليها فيديو، وتدريب الودن للي ليها كلمات متشابهة بس
const levelSteps = (level) => [
  'listen', 'words', 'grammar', 'sentences', 'chat', 'write',
  level.video ? 'video' : level.pairs?.length ? 'ears' : null, 'mission',
].filter(Boolean).map((id) => STEP_INFO[id]);
export const FOUNDATION_STEPS = [
  ['letters', 'abc', 'الحروف', 'اسم كل حرف وكلمة مثال'],
  ['sounds', 'soundwave', 'أصوات بتلخبطنا', 'P وB و V و th'],
  ['numbers', 'numbers', 'الأرقام', 'من 0 لـ 100'],
  ['video', 'video', 'فيديو الحروف', 'اتفرج وبعده تدريب ودن'],
];
export const stepsFor = (level) => (level.id === 0 ? FOUNDATION_STEPS : levelSteps(level));

const back = (level) => `#/level/${level.id}`;

// بعد ما الخطوة تخلص
function complete(root, level, step, note) {
  markStep(level.id, step);
  const list = stepsFor(level);
  const next = list.find(([id]) => !stepDone(level.id, id));
  root.replaceChildren(h('div', { class: 'finish' },
    h('div', { class: 'stamp' }, icon('check')),
    h('h2', {}, 'خلصت الخطوة'),
    note && h('p', {}, note),
    next
      ? button(`التالي: ${next[2]}`, () => { go(`#/step/${level.id}/${next[0]}`); })
      : button('ادخل الامتحان', () => { go(`#/step/${level.id}/exam`); }),
    button('رجوع لليفل', () => { go(back(level)); }, { kind: 'ghost' })));
}

function frame(root, level, title, ...content) {
  root.replaceChildren(topbar(title, back(level)), ...content.flat(Infinity).filter(Boolean));
  window.scrollTo(0, 0);
}

function listenStep(root, level, ctx) {
  let shown = false;
  let playing = false;
  const speakers = [...new Set(level.dialogue.map((l) => l[0]))];
  const pitch = (who) => (speakers.indexOf(who) === 0 ? 0.9 : 1.25);
  const bubbles = level.dialogue.map(([who, en, ar]) => h('button', {
    type: 'button', class: `bubble ${speakers.indexOf(who) ? 'b' : 'a'}`,
    onclick: () => say(en, { pitch: pitch(who) }),
  }, h('small', {}, who), h('span', { class: 'en', dir: 'ltr' }, en), h('span', { class: 'ar' }, ar)));
  const list = h('div', { class: 'chatlog hidden-text' }, bubbles);
  const reveal = button('اظهر الكلام', () => {
    shown = !shown;
    list.classList.toggle('hidden-text', !shown);
    reveal.querySelector('span:last-child').textContent = shown ? 'اخفي الكلام' : 'اظهر الكلام';
  }, { kind: 'ghost', ic: 'eye' });
  reveal.disabled = true;
  const quiz = button('أسئلة الفهم', () => runSession({
    root, exitHash: back(level),
    questions: level.dialogueQ.map((_, i) => Q.dialogueQ(level, i)),
    onDone: () => complete(root, level, 'listen'),
  }));
  quiz.disabled = !stepDone(level.id, 'listen');
  const play = button('شغّل الحوار', async () => {
    if (playing) return;
    playing = true;
    play.disabled = true;
    for (let i = 0; i < level.dialogue.length && ctx.alive(); i += 1) {
      const [who, en] = level.dialogue[i];
      bubbles[i].classList.add('now');
      bubbles[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      await say(en, { pitch: pitch(who) });
      bubbles[i].classList.remove('now');
    }
    playing = false;
    play.disabled = false;
    reveal.disabled = false;
    quiz.disabled = false;
  }, { ic: 'play' });
  frame(root, level, 'استماع',
    h('p', { class: 'lead' }, 'اسمع الحوار مرة أو اتنين من غير ما تقرا. وبعدين اظهر الكلام.'),
    list, h('div', { class: 'dock' }, play, h('div', { class: 'pair' }, reveal, quiz)));
}

function wordsStep(root, level) {
  const id = `${level.id}:words`;
  let i = Math.min(get().idx[id] || 0, level.words.length - 1);
  const quiz = () => {
    learnWords(level.words.map((w) => Q.wordKey(level.id, w[0])));
    runSession({
      root, exitHash: back(level),
      questions: Q.wordsQuiz(level),
      onDone: () => { update((d) => { d.idx[id] = 0; }); complete(root, level, 'words', 'الكلمات دخلت قائمة المراجعة بتاعتك.'); },
    });
  };
  const show = () => {
    const [en, ar, pic, opp] = level.words[i];
    update((d) => { d.idx[id] = i; });
    const last = i === level.words.length - 1;
    frame(root, level, `كلمة ${i + 1} من ${level.words.length}`,
      bar(i + 1, level.words.length),
      h('article', { class: 'card word' },
        pic && h('div', { class: 'pic' }, pic),
        h('div', { class: 'en', dir: 'ltr' }, en),
        h('div', { class: 'ar' }, ar),
        opp && h('button', { type: 'button', class: 'opp', onclick: () => say(opp) }, 'عكسها: ', h('bdi', { dir: 'ltr' }, opp)),
        h('div', { class: 'row center' }, speakButton(en, { big: true }), speakButton(en, { slow: true }))),
      micBox(en),
      h('div', { class: 'dock two' },
        button('السابق', () => { i -= 1; show(); }, { kind: 'ghost', disabled: i === 0 }),
        button(last ? 'اختبرني' : 'التالي', () => { if (last) quiz(); else { i += 1; show(); } })));
    say(en);
  };
  show();
}

function grammarStep(root, level) {
  const g = level.grammar;
  frame(root, level, 'القاعدة',
    h('article', { class: 'card' }, h('h2', {}, mix(g.title)), g.explain.map((p) => h('p', {}, mix(p)))),
    h('div', { class: 'examples' }, g.examples.map(([en, ar]) => h('div', { class: 'ex' },
      speakButton(en), h('div', {}, h('div', { class: 'en', dir: 'ltr' }, en), h('div', { class: 'ar' }, ar))))),
    h('div', { class: 'dock' }, button('تمرين على القاعدة', () => runSession({
      root, exitHash: back(level), questions: g.questions.map((q) => Q.grammarQ(level, q)),
      onDone: () => complete(root, level, 'grammar'),
    }))));
}

function sentencesStep(root, level) {
  const id = `${level.id}:sentences`;
  let i = Math.min(get().idx[id] || 0, level.sentences.length - 1);
  const show = () => {
    const [en, ar] = level.sentences[i];
    update((d) => { d.idx[id] = i; });
    const last = i === level.sentences.length - 1;
    frame(root, level, `جملة ${i + 1} من ${level.sentences.length}`,
      bar(i + 1, level.sentences.length),
      h('article', { class: 'card sentence' },
        h('div', { class: 'en', dir: 'ltr' }, en),
        h('div', { class: 'ar' }, ar),
        h('div', { class: 'row center' }, speakButton(en, { big: true }), speakButton(en, { slow: true }))),
      h('p', { class: 'lead center' }, 'اسمع، وبعدين قولها زيه بالظبط.'),
      micBox(en),
      h('div', { class: 'dock two' },
        button('السابق', () => { i -= 1; show(); }, { kind: 'ghost', disabled: i === 0 }),
        button(last ? 'تمرين على الجمل' : 'التالي', () => {
          if (last) {
            update((d) => { d.idx[id] = 0; });
            runSession({ root, exitHash: back(level), questions: Q.sentencesQuiz(level), onDone: () => complete(root, level, 'sentences') });
          } else { i += 1; show(); }
        })));
    say(en);
  };
  show();
}

function chatStep(root, level, ctx) {
  let c = 0;
  let t = 0;
  let log;
  let area;
  const bubble = (side, text) => {
    const b = h('button', { type: 'button', class: `bubble ${side}`, onclick: () => say(text) }, h('span', { class: 'en', dir: 'ltr' }, text));
    log.append(b);
    return b;
  };
  const startChat = () => {
    const speakMode = c === 1;
    log = h('div', { class: 'chatlog' });
    area = h('div', { class: 'replies' });
    frame(root, level, level.chats[c].title,
      h('p', { class: 'lead' }, speakMode ? 'المرة دي رد بصوتك. قول الرد الصح بالمايك.' : 'اسمع، واختار الرد المناسب.'),
      log, area);
    t = 0;
    turn();
  };
  const turn = () => {
    const chat = level.chats[c];
    const speakMode = c === 1;
    const current = chat.turns[t];
    if (!current) {
      area.replaceChildren(button(c < level.chats.length - 1 ? 'المحادثة اللي بعدها' : 'خلصت', () => {
        if (c < level.chats.length - 1) { c += 1; startChat(); } else complete(root, level, 'chat');
      }));
      return;
    }
    bubble('a', current.them);
    say(current.them);
    const answer = current.replies[0];
    const q = { type: 'mc', key: `q:${level.id}:ch:${c}:${t}`, ask: 'رد على المحادثة', prompt: current.them, say: current.them, answer, options: shuffle(current.replies), sayAnswer: answer };
    let answered = false;
    const accept = () => {
      if (!ctx.alive()) return;
      area.replaceChildren();
      bubble('b', answer);
      t += 1;
      say(answer).then(() => { if (ctx.alive()) setTimeout(turn, 500); });
    };
    const miss = () => { if (!answered) { recordAnswer(q, false); answered = true; } };
    const hit = () => { if (!answered) recordAnswer(q, true); accept(); };
    const options = q.options.map((o) => h('button', {
      type: 'button', class: 'opt', dir: 'ltr',
      onclick: (e) => {
        if (o === answer) hit();
        else { miss(); e.currentTarget.classList.add('wrong'); e.currentTarget.disabled = true; toast('مش مناسب هنا، جرّب رد تاني'); }
      },
    }, o));
    area.replaceChildren(...[
      ...options,
      speakMode && micBox(answer, (ok) => { if (ok) hit(); }),
    ].filter(Boolean));
    area.scrollIntoView({ block: 'end', behavior: 'smooth' });
  };
  startChat();
}

function writeStep(root, level) {
  runSession({
    root, exitHash: back(level), questions: Q.writeSet(level),
    onDone: () => complete(root, level, 'write'),
  });
}

let ytPromise;
function loadYouTube() {
  ytPromise ||= new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { ytPromise = null; reject(new Error('offline')); };
    document.head.append(s);
    setTimeout(() => { if (!window.YT?.Player) { ytPromise = null; reject(new Error('timeout')); } }, 10000);
    return undefined;
  });
  return ytPromise;
}

// بنعدّ الثواني اللي اتشغلت فعلا، عشان القفز لآخر الفيديو ما يتحسبش
function videoStep(root, level, ctx) {
  const v = level.video;
  const need = 0.8;
  const seen = new Set();
  let unlocked = !!get().videos[v.id];
  const status = h('p', { class: 'lead center' }, unlocked ? 'اتفرجت عليه قبل كده.' : 'اتفرج على الفيديو، والتدريب هيتفتح لما تكمله.');
  const meter = h('div', { class: 'bar' }, h('i', { style: `width:${unlocked ? 100 : 0}%` }));
  const train = button('تدريب الودن', () => runSession({
    root, exitHash: back(level), questions: v.pairs.map((p) => Q.pairQ(level.id, p)),
    onDone: () => complete(root, level, 'video'),
  }), { disabled: !unlocked });
  const holder = h('div', { id: 'player' });
  const fallback = h('div', { class: 'fallback' });
  frame(root, level, 'النطق',
    h('h2', { class: 'vtitle' }, mix(v.title)),
    h('div', { class: 'video' }, holder), meter, status, fallback,
    h('a', { class: 'link', href: `https://www.youtube.com/watch?v=${v.id}`, target: '_blank', rel: 'noopener' }, 'افتحه في تطبيق YouTube'),
    h('div', { class: 'dock' }, train));

  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    update((d) => { d.videos[v.id] = Date.now(); });
    train.disabled = false;
    meter.firstChild.style.width = '100%';
    status.textContent = 'برافو، كملت الفيديو. يلا على التدريب.';
  };

  // لو المشغّل ما اشتغلش: يتفرج من YouTube ويأكد بإيده (ويتسجل إنه بإيده)
  const manual = () => {
    if (unlocked) return;
    fallback.replaceChildren(
      h('p', {}, 'الفيديو مش راضي يشتغل هنا. اتفرج عليه من YouTube وبعدين أكد.'),
      button('أكدت إني اتفرجت عليه', () => { update((d) => { d.videos[v.id] = 'manual'; }); unlocked = true; train.disabled = false; fallback.replaceChildren(); }, { kind: 'ghost' }));
  };

  loadYouTube().then((YT) => {
    if (!ctx.alive()) return;
    let timer;
    const player = new YT.Player(holder, {
      videoId: v.id,
      playerVars: { rel: 0, playsinline: 1 },
      events: {
        onError: manual,
        onStateChange: (e) => {
          clearInterval(timer);
          if (e.data !== YT.PlayerState.PLAYING) return;
          timer = setInterval(() => {
            const total = player.getDuration();
            seen.add(Math.floor(player.getCurrentTime()));
            if (!total || unlocked) return;
            const ratio = seen.size / total;
            meter.firstChild.style.width = `${Math.min(100, Math.round((ratio / need) * 100))}%`;
            if (ratio >= need) unlock();
          }, 500);
        },
      },
    });
    ctx.onLeave(() => { clearInterval(timer); player.destroy?.(); });
  }).catch(manual);
}

function earsStep(root, level) {
  frame(root, level, 'تدريب الودن',
    h('p', { class: 'lead' }, 'اسمع كل زوج كلمات، وركّز في الفرق بينهم. وبعدين اتدرّب.'),
    h('div', { class: 'examples pairs' }, level.pairs.map(([a, b]) => h('div', { class: 'ex' },
      speakButton(a), h('span', { class: 'en', dir: 'ltr' }, a), speakButton(b), h('span', { class: 'en', dir: 'ltr' }, b)))),
    h('div', { class: 'dock' }, button('تدريب الودن', () => runSession({
      root, exitHash: back(level), questions: level.pairs.map((p) => Q.pairQ(level.id, p)),
      onDone: () => complete(root, level, 'ears'),
    }))));
}

function missionStep(root, level) {
  const area = h('textarea', { rows: '5', dir: 'auto', placeholder: 'اكتب هنا', 'aria-label': 'اكتب اللي عملته' });
  area.value = get().missions[level.id]?.text || '';
  frame(root, level, 'مهمة برّه التطبيق',
    h('article', { class: 'card' }, h('p', {}, mix(level.mission))), area,
    h('div', { class: 'dock' }, button('سجّل المهمة', () => {
      if (area.value.trim().length < 10) { toast('اكتب اللي عملته في سطر على الأقل'); return; }
      update((d) => { d.missions[level.id] = { text: area.value.trim().slice(0, 1500), at: Date.now() }; });
      complete(root, level, 'mission');
    })));
}

function lettersStep(root, level) {
  frame(root, level, 'الحروف',
    h('p', { class: 'lead' }, 'دوس على الحرف تسمع اسمه، وعلى الكلمة تسمعها.'),
    h('div', { class: 'letters' }, level.letters.map(([L, word, ar, pic]) => h('div', { class: 'letter' },
      h('button', { type: 'button', class: 'L', dir: 'ltr', onclick: () => say(L) }, `${L} ${L.toLowerCase()}`),
      h('button', { type: 'button', class: 'W', onclick: () => say(word) }, h('span', { class: 'emo' }, pic), h('bdi', { dir: 'ltr' }, word), h('small', {}, ar))))),
    h('div', { class: 'dock' }, button('حفظتهم', () => complete(root, level, 'letters'))));
}

function soundsStep(root, level) {
  frame(root, level, 'أصوات بتلخبطنا',
    level.sounds.map(([sound, tip, words]) => h('article', { class: 'card sound-row' },
      h('h2', { dir: 'ltr' }, sound), h('p', {}, mix(tip)),
      h('div', { class: 'row wrap', dir: 'ltr' }, words.map((w) => h('button', { type: 'button', class: 'chip', onclick: () => say(w, { rate: 0.7 }) }, icon('sound'), w))))),
    h('div', { class: 'dock' }, button('فهمت', () => complete(root, level, 'sounds'))));
}

function numbersStep(root, level) {
  frame(root, level, 'الأرقام',
    h('div', { class: 'numbers' }, level.numbers.map(([n, w]) => h('button', { type: 'button', onclick: () => say(w) },
      h('strong', {}, n), h('span', { dir: 'ltr' }, w)))),
    h('div', { class: 'dock' }, button('اختبرني', () => runSession({
      root, exitHash: back(level),
      questions: sample(level.numbers, 10).map(([n, w]) => ({
        type: 'listen', key: `q:0:n:${n}`, ask: 'سمعت رقم كام؟', say: w, answer: String(n),
        options: shuffle([String(n), ...sample(level.numbers.filter((x) => x[0] !== n), 3).map((x) => String(x[0]))]),
      })),
      onDone: () => complete(root, level, 'numbers'),
    }))));
}

// نتيجة أي امتحان
export function examResult(root, { key, score, right, total, backHash, note }) {
  saveExam(key, score);
  const passed = score >= PASS;
  root.replaceChildren(h('div', { class: `finish ${passed ? 'pass' : 'retry'}` },
    h('div', { class: 'stamp' }, icon(passed ? 'trophy' : 'review')),
    h('h2', {}, passed ? 'نجحت' : 'لسه شوية'),
    h('p', { class: 'score' }, `${Math.round(score * 100)}%`),
    h('p', {}, `${right} صح من ${total}. النجاح من ${pct(PASS)}.`),
    !passed && h('p', {}, 'غلطاتك اتسجلت في "أخطائي". راجعها وادخل تاني، مفيش عدد محاولات.'),
    passed && note && h('p', { class: 'note' }, note),
    !passed && button('راجع أخطائي', () => { go('#/mistakes'); }),
    button(passed ? 'كمّل' : 'رجوع', () => { go(backHash); }, { kind: passed ? 'primary' : 'ghost' })));
}

function examStep(root, level) {
  const questions = level.id === 0 ? Q.foundationExam(level) : Q.buildExam([level], EXAM_SIZE);
  runSession({
    root, mode: 'exam', exitHash: back(level), questions,
    onDone: (r) => examResult(root, {
      key: `L${level.id}`, ...r, backHash: back(level),
      note: level.video && !get().videos[level.video.id] ? 'فاضلك فيديو النطق عشان الليفل يتحسب.' : null,
    }),
  });
}

export const levelPassed = (level) => examPassed(`L${level.id}`) && (!level.video || !!get().videos[level.video.id]);

const RUN = {
  listen: listenStep, words: wordsStep, grammar: grammarStep, sentences: sentencesStep, chat: chatStep,
  write: writeStep, video: videoStep, ears: earsStep, mission: missionStep, exam: examStep,
  letters: lettersStep, sounds: soundsStep, numbers: numbersStep,
};

export function runStep(root, level, step, ctx) {
  stopSpeaking();
  const fn = RUN[step];
  if (!fn) { go(back(level)); return; }
  fn(root, level, ctx);
}
