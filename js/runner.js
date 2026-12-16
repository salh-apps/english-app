// شاشة حل الأسئلة: سؤال واحد في كل مرة، ورد فوري
import { h, icon, button, speakButton, micBox, shuffle, bar, confirmBox, go } from './ui.js';
import { say, normalize, canListen, stopListening } from './speech.js';
import { recordAnswer } from './store.js';

// practice: الغلط بيرجع تاني في الآخر | exam: مرة واحدة والنتيجة على أول إجابة
export function runSession({ root, questions, mode = 'practice', exitHash, onDone }) {
  const queue = [...questions];
  const retries = new Map();
  let done = 0;
  let right = 0;
  let counted = 0;

  const show = () => {
    stopListening();
    const q = queue.shift();
    if (!q) { onDone({ score: counted ? right / counted : 1, right, total: counted }); return; }
    const first = !retries.has(q);
    let answered = false;
    const body = h('div', { class: 'qbody' });
    const sheet = h('div', { class: 'sheet', 'aria-live': 'polite' });

    const finish = (ok, { skipped = false } = {}) => {
      if (answered) return;
      answered = true;
      if (!skipped) {
        recordAnswer(q, ok);
        if (first) { counted += 1; if (ok) right += 1; }
      }
      const tries = retries.get(q) || 0;
      if (!ok && !skipped && mode === 'practice' && tries < 2) { retries.set(q, tries + 1); queue.push(q); } else done += 1;
      body.querySelectorAll('button.opt, button.tile, input, .check').forEach((b) => { b.disabled = true; });
      const spoken = q.sayAnswer || q.say;
      sheet.className = `sheet open ${ok ? 'ok' : 'no'}`;
      sheet.replaceChildren(...[
        h('div', { class: 'verdict' }, icon(ok ? 'check' : 'x'),
          h('strong', {}, skipped ? 'اتخطّيت' : ok ? 'صح، برافو' : 'مش دي، وده عادي')),
        !ok && !skipped && h('p', { class: 'answer' }, 'الصح: ', h('bdi', {}, q.answer)),
        h('div', { class: 'row' }, spoken && speakButton(spoken), button('التالي', show, { kind: 'primary grow' })),
      ].filter(Boolean));
      if (spoken && q.type !== 'speak') say(spoken);
      sheet.querySelector('.btn').focus({ preventScroll: true });
    };

    if (q.type === 'mc' || q.type === 'listen') {
      if (q.type === 'listen') {
        body.append(h('div', { class: 'row center' }, speakButton(q.say, { big: true }), speakButton(q.say, { slow: true })));
        setTimeout(() => say(q.say), 250);
      } else {
        body.append(h('div', { class: 'prompt' },
          q.pic && h('div', { class: 'pic' }, q.pic),
          h('div', { class: 'ptext', dir: 'auto' }, q.prompt),
          q.sub && h('div', { class: 'sub' }, q.sub),
          q.say && speakButton(q.say)));
      }
      body.append(h('div', { class: 'opts' }, q.options.map((o) => h('button', {
        type: 'button', class: 'opt', dir: 'auto',
        onclick: (e) => {
          const ok = o === q.answer;
          e.currentTarget.classList.add(ok ? 'right' : 'wrong');
          if (!ok) [...body.querySelectorAll('.opt')].find((b) => b.textContent === q.answer)?.classList.add('right');
          finish(ok);
        },
      }, o))));
    }

    if (q.type === 'arrange') {
      const words = q.answer.split(' ').map((w) => w.replace(/[.,?!]+$/, '')); // من غير علامات عشان ما تبقاش تلميح
      let mixed = shuffle(words);
      if (words.length > 1 && mixed.join(' ') === words.join(' ')) mixed = [...words].reverse();
      const line = h('div', { class: 'line', dir: 'ltr' });
      const bank = h('div', { class: 'bank', dir: 'ltr' });
      const check = button('تأكيد', () => finish(normalize([...line.children].map((c) => c.textContent).join(' ')) === normalize(q.answer)), { kind: 'primary check' });
      check.disabled = true;
      mixed.forEach((w) => {
        const tile = h('button', { type: 'button', class: 'tile' }, w);
        tile.addEventListener('click', () => {
          (tile.parentElement === bank ? line : bank).append(tile);
          check.disabled = line.children.length !== words.length;
        });
        bank.append(tile);
      });
      body.append(h('div', { class: 'prompt' }, h('div', { class: 'ptext' }, q.prompt)), line, bank, check);
    }

    if (q.type === 'type') {
      const input = h('input', {
        class: 'typein', dir: 'ltr', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off',
        spellcheck: 'false', placeholder: 'Type here', 'aria-label': 'اكتب الإجابة بالإنجليزي',
      });
      const check = button('تأكيد', () => { if (input.value.trim()) finish(normalize(input.value) === normalize(q.answer)); }, { kind: 'primary check' });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check.click(); } });
      if (q.dictate) {
        body.append(h('div', { class: 'row center' }, speakButton(q.say, { big: true }), speakButton(q.say, { slow: true })), input, check);
        setTimeout(() => say(q.say), 250);
      } else {
        body.append(h('div', { class: 'prompt' }, q.pic && h('div', { class: 'pic' }, q.pic), h('div', { class: 'ptext', dir: 'auto' }, q.prompt)), input, check);
      }
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    }

    if (q.type === 'speak') {
      let attempts = 0;
      body.append(
        h('div', { class: 'prompt' }, h('div', { class: 'ptext', dir: 'ltr' }, q.prompt), h('div', { class: 'sub' }, q.sub), speakButton(q.say)),
        micBox(q.answer, (ok) => { attempts += 1; if (ok || attempts >= 3) finish(ok); }),
        button(canListen ? 'مش هقدر أتكلم دلوقتي' : 'قلتها، كمّل', () => finish(true, { skipped: true }), { kind: 'ghost' }),
      );
    }

    const total = questions.length;
    root.replaceChildren(
      h('header', { class: 'top quiz' },
        h('button', {
          type: 'button', class: 'iconbtn', 'aria-label': 'خروج',
          onclick: async () => { if (mode !== 'exam' || await confirmBox('لو خرجت، الامتحان هيبدأ من الأول.', 'اخرج')) go(exitHash); },
        }, icon('x')),
        bar(done, total), h('span', { class: 'count' }, `${Math.min(done + 1, total)}/${total}`)),
      h('p', { class: 'ask' }, q.ask), body, sheet,
    );
    window.scrollTo(0, 0);
  };
  show();
}
