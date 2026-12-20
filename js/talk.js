// شاشة المدرّس الذكي: محادثة بالإنجليزي مع تصحيح بالعربي
import { h, icon, button, topbar, toast, speakButton } from './ui.js';
import { say, stopSpeaking, canListen, listen, canSpeak } from './speech.js';
import { stats } from './screens.js';
import { stageOf } from '../data/curriculum.js';
import { MODELS, MAX_INPUT, MAX_TURNS, SCENARIOS, FIRST_MESSAGE, systemPrompt, parseReply, explainError, errorDetail, explainSystemPrompt, parseExplain } from './tutor.js';

let autoSpeak = true;

export function talk(root, session, ctx) {
  if (!session.cloud) {
    root.replaceChildren(topbar('المدرّس الذكي'), h('p', { class: 'empty' }, 'المدرّس بيشتغل بعد الدخول بحساب Google.'));
    return;
  }
  picker(root, session, ctx);
}

function picker(root, session, ctx) {
  const stage = stageOf(stats().current)?.n || 1;
  root.replaceChildren(
    topbar('المدرّس الذكي'),
    h('p', { class: 'lead' }, 'اتكلم أو اكتب بالإنجليزي، والمدرّس يرد عليك ويصلّح غلطاتك بالعربي. هيكلمك على مستوى المرحلة ' + stage + '.'),
    h('div', { class: 'stack' }, SCENARIOS.map((s) => h('button', { type: 'button', class: 'startcard', onclick: () => chat(root, session, ctx, s, stage) },
      h('strong', {}, s.title), h('span', {}, s.sub)))));
}

function chat(root, session, ctx, scenario, stage) {
  const log = h('div', { class: 'chatlog', 'aria-live': 'polite' });
  const input = h('input', { class: 'chatin', type: 'text', dir: 'ltr', maxlength: MAX_INPUT, placeholder: 'Write in English…', autocomplete: 'off', autocapitalize: 'sentences', enterkeyhint: 'send' });
  const sendBtn = h('button', { type: 'submit', class: 'iconbtn send', 'aria-label': 'ابعت' }, icon('next'));
  const micBtn = canListen && h('button', { type: 'button', class: 'iconbtn', 'aria-label': 'اتكلم' }, icon('mic'));
  const soundBtn = canSpeak && h('button', { type: 'button', class: `iconbtn ${autoSpeak ? 'active' : ''}`, 'aria-label': 'الصوت التلقائي', 'aria-pressed': String(autoSpeak) }, icon('sound'));
  const form = h('form', { class: 'composer' }, micBtn, input, sendBtn);

  let session$ = null;
  let busy = false;
  let turns = 0;
  let alive = true;
  ctx.onLeave(() => { alive = false; });

  const bubble = (kind, text) => {
    const b = h('div', { class: `bubble ${kind}` }, h('p', { dir: 'ltr', class: 'en' }, text));
    log.append(b);
    b.scrollIntoView({ block: 'end', behavior: 'smooth' });
    return b;
  };
  const typing = () => {
    const b = h('div', { class: 'bubble tutor typing', 'aria-label': 'المدرّس بيكتب' }, h('i'), h('i'), h('i'));
    log.append(b);
    b.scrollIntoView({ block: 'end', behavior: 'smooth' });
    return b;
  };
  // زرار "مش فاهم؟ اشرح لي" تحت رسالة المدرّس: معنى + كلمات + ردود + ترتيب
  const explainPanel = (d) => h('div', { class: 'explain' },
    d.translation && h('section', {}, h('h4', {}, 'معناها'), h('p', { class: 'xar' }, d.translation)),
    d.words.length > 0 && h('section', {}, h('h4', {}, 'الكلمات'),
      h('ul', { class: 'wordlist' }, d.words.map((w) => h('li', {}, h('b', { dir: 'ltr' }, w.en), h('span', { class: 'xar' }, w.ar))))),
    d.replies.length > 0 && h('section', {}, h('h4', {}, 'ممكن ترد بـ (دوس على الجملة)'),
      d.replies.map((r) => h('button', { type: 'button', class: 'replychip', onclick: () => { input.value = r.en; input.focus(); } },
        h('b', { dir: 'ltr' }, r.en), h('small', { class: 'xar' }, r.ar)))),
    d.order.parts.length > 0 && h('section', {}, h('h4', {}, 'ترتيب الجملة'),
      d.order.pattern && h('p', { class: 'pattern', dir: 'ltr' }, d.order.pattern),
      h('div', { class: 'parts', dir: 'ltr' }, d.order.parts.map((p) => h('span', { class: 'part' }, h('b', {}, p.en), h('small', {}, p.ar)))),
      d.order.note && h('p', { class: 'xar note' }, d.order.note)));

  const explainButton = (b, sentence) => {
    let panel = null;
    let loading = false;
    const label = h('span', {}, 'مش فاهم؟ اشرح لي');
    const btn = h('button', {
      type: 'button',
      class: 'explainbtn',
      onclick: async () => {
        if (panel) { panel.hidden = !panel.hidden; label.textContent = panel.hidden ? 'مش فاهم؟ اشرح لي' : 'اقفل الشرح'; return; }
        if (loading) return;
        loading = true;
        btn.disabled = true;
        label.textContent = 'ثواني…';
        try {
          const raw = await session.cloud.explain(explainSystemPrompt(stage, scenario), sentence, MODELS);
          if (!alive) return;
          panel = explainPanel(parseExplain(raw));
          b.append(panel);
          label.textContent = 'اقفل الشرح';
          panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } catch (e) {
          if (!alive) return;
          console.error('explain error', e);
          label.textContent = 'مش فاهم؟ اشرح لي';
          toast(/explain:|JSON|Unexpected/i.test(`${e?.message}`) ? 'مقدرتش أشرحها. جرّب تاني.' : explainError(e));
        } finally {
          loading = false;
          btn.disabled = false;
        }
      },
    }, icon('words'), label);
    return btn;
  };

  const setBusy = (v) => { busy = v; sendBtn.disabled = v; input.disabled = v; if (micBtn) micBtn.disabled = v; };

  async function ask(text, userBubble) {
    let ok = false;
    setBusy(true);
    const wait = typing();
    try {
      session$ ||= await session.cloud.startTutor(systemPrompt(stage, scenario), MODELS);
      const { reply, fix, tip } = parseReply(await session$.send(text));
      if (!alive) return;
      wait.remove();
      log.querySelector('.techerr')?.remove();
      turns += 1;
      if (userBubble && (fix || tip)) {
        userBubble.append(...[
          fix && h('p', { class: 'fix', dir: 'ltr' }, icon('check'), h('span', {}, fix)),
          tip && h('p', { class: 'tip' }, tip),
        ].filter(Boolean));
      }
      const b = bubble('tutor', reply || '…');
      if (reply) {
        b.append(speakButton(reply), explainButton(b, reply));
        if (autoSpeak) say(reply);
      }
      if (turns >= MAX_TURNS) toast('المحادثة طالت. ابدأ محادثة جديدة.');
      ok = true;
    } catch (e) {
      if (!alive) return false;
      wait.remove();
      toast(explainError(e));
      console.error('tutor error', e);
      log.querySelector('.techerr')?.remove();
      const detail = h('p', { class: 'techerr', dir: 'ltr' }, errorDetail(e));
      log.append(detail);
      if (/app.?check/i.test(`${e?.code} ${e?.message}`) && session.cloud.diagnose) {
        session.cloud.diagnose().then((d) => { if (detail.isConnected) detail.append(h('br'), d); }).catch(() => {});
      }
      if (userBubble) { userBubble.remove(); input.value = text; } else {
        const retry = button('حاول تاني', () => { retry.remove(); ask(FIRST_MESSAGE, null); }, { kind: 'ghost' });
        log.append(retry);
      }
    } finally {
      if (alive) { setBusy(false); input.focus(); }
    }
    return ok;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || busy) return;
    if (turns >= MAX_TURNS) { toast('المحادثة طالت. ابدأ محادثة جديدة.'); return; }
    stopSpeaking();
    input.value = '';
    ask(text, bubble('me', text));
  });

  micBtn?.addEventListener('click', async () => {
    if (busy) return;
    micBtn.classList.add('on');
    try {
      input.value = (await listen())[0] || '';
      input.focus();
    } catch (err) {
      toast(err.message === 'not-allowed' ? 'المايك مقفول. افتح إذن المايك للموقع من إعدادات Chrome.'
        : err.message === 'network' ? 'المايك محتاج نت.' : 'ما سمعتش حاجة. جرّب تاني.');
    } finally { micBtn.classList.remove('on'); }
  });

  soundBtn?.addEventListener('click', () => {
    autoSpeak = !autoSpeak;
    soundBtn.classList.toggle('active', autoSpeak);
    soundBtn.setAttribute('aria-pressed', String(autoSpeak));
    if (!autoSpeak) stopSpeaking();
  });

  root.replaceChildren(
    h('header', { class: 'top' },
      h('a', { class: 'iconbtn', href: '#/talk', 'aria-label': 'موضوع تاني', onclick: (e) => { e.preventDefault(); stopSpeaking(); picker(root, session, ctx); } }, icon('back')),
      h('h1', {}, scenario.title), soundBtn),
    log, form);

  ask(FIRST_MESSAGE, null);
}

