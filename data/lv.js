// صيغة كتابة مختصرة للليفل. كل قسم بيبدأ بـ @ وكل سطر فيه | بين الحاجات.
// @words      en | عربي | إيموجي | عكسها
// @dialogue   Ali: Hello! | أهلا!
// @dq         سؤال؟ | الإجابة الصح ; غلط ; غلط
// @grammar    title: ... / = شرح / ex: en | ar / q: جملة ___ | الصح ; غلط ; غلط
// @sentences  en | عربي
// @chat عنوان   كلام الطرف التاني | الرد الصح ; رد غلط ; رد غلط
// @pairs      كلمة | كلمة (متشابهتين في النطق)
// @video      معرّف_يوتيوب | عنوان
// @mission    نص المهمة
const cut = (line) => line.split(' | ').map((s) => s.trim());
const opts = (s) => s.split(' ; ').map((x) => x.trim());

export function parse(text) {
  const out = { words: [], dialogue: [], dialogueQ: [], grammar: { title: '', explain: [], examples: [], questions: [] }, sentences: [], chats: [], pairs: [] };
  let section = '';
  let chat = null;
  let video = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('//')) continue;
    if (line.startsWith('@')) {
      const i = line.indexOf(' ');
      section = i < 0 ? line.slice(1) : line.slice(1, i);
      const arg = i < 0 ? '' : line.slice(i + 1).trim();
      if (section === 'chat') { chat = { title: arg, turns: [] }; out.chats.push(chat); }
      if (section === 'video') { const [id, title] = cut(arg); video = { id, title: title || '', pairs: [] }; }
      if (section === 'mission') out.mission = arg;
      continue;
    }
    const p = cut(line);
    if (section === 'words') out.words.push([p[0], p[1], p[2] || '', p[3] || undefined]);
    else if (section === 'dialogue') {
      const m = p[0].match(/^([^:]+): (.*)$/);
      out.dialogue.push([m[1], m[2], p[1]]);
    } else if (section === 'dq') { const o = opts(p[1]); out.dialogueQ.push({ q: p[0], options: o }); }
    else if (section === 'grammar') {
      if (line.startsWith('title:')) out.grammar.title = line.slice(6).trim();
      else if (line.startsWith('= ')) out.grammar.explain.push(line.slice(2).trim());
      else if (line.startsWith('ex: ')) out.grammar.examples.push(cut(line.slice(4)));
      else if (line.startsWith('q: ')) { const q = cut(line.slice(3)); out.grammar.questions.push([q[0], opts(q[1])]); }
    } else if (section === 'sentences') out.sentences.push([p[0], p[1]]);
    else if (section === 'chat') chat.turns.push({ them: p[0], replies: opts(p[1]) });
    else if (section === 'pairs') out.pairs.push([p[0], p[1]]);
    else if (section === 'mission') out.mission += ` ${line}`;
  }
  if (video) { video.pairs = out.pairs; out.video = video; }
  return out;
}

export const lv = (id, title, goal, text) => ({ id, title, goal, ...parse(text) });

// بيضيف على ليفل موجود (كلمات وجمل ومحادثات وتمارين)
export function extend(base, text) {
  if (!text) return base;
  const more = parse(text);
  return {
    ...base,
    words: [...base.words, ...more.words],
    sentences: [...base.sentences, ...more.sentences],
    chats: [...base.chats, ...more.chats],
    dialogue: more.dialogue.length ? more.dialogue : base.dialogue,
    dialogueQ: [...base.dialogueQ, ...more.dialogueQ],
    pairs: [...(base.pairs || []), ...more.pairs],
    grammar: {
      ...base.grammar,
      explain: [...base.grammar.explain, ...more.grammar.explain],
      examples: [...base.grammar.examples, ...more.grammar.examples],
      questions: [...base.grammar.questions, ...more.grammar.questions],
    },
  };
}
