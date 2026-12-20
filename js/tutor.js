// المدرّس الذكي: الكلام الجاهز اللي بنبعته لـ Gemini، وفك شكل الرد. من غير أي حاجة بتلمس الشاشة.

// أول موديل بيتجرّب، ولو مش موجود بنجرّب اللي بعده (كلهم من غير فواتير)
// كلهم متاحين من غير فاتورة. لو واحد وصل للحد أو مش متاح بنكمل بالتاني.
export const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-4-hydrogen', 'gemini-helium'];

export const MAX_INPUT = 300;
export const MAX_TURNS = 40;

export const SCENARIOS = [
  { id: 'free', title: 'كلام حر', sub: 'اتكلم في أي موضوع يومي', role: 'Have a relaxed everyday chat about the learner\'s day, hobbies or plans.' },
  { id: 'intro', title: 'أعرّف بنفسي', sub: 'اسمك وشغلك وعيلتك', role: 'You just met the learner at a friendly event. Ask about their name, job, family and where they live.' },
  { id: 'client', title: 'مكالمة مع عميل', sub: 'طلبات وأسعار وتوصيل', role: 'You are a purchasing manager of a hotel talking on the phone with the learner, who supplies fresh vegetables and fruit. Talk about orders, quantities, prices, delivery time and quality. Stay polite and professional.' },
  { id: 'restaurant', title: 'في مطعم', sub: 'تطلب أكل وتسأل', role: 'You are a waiter in a restaurant. The learner is the customer. Help them order food and drinks and ask about the bill.' },
  { id: 'travel', title: 'سفر وفندق', sub: 'مطار وحجز وإقامة', role: 'You are a hotel receptionist helping the learner check in, ask about the room, breakfast and places to visit.' },
  { id: 'shop', title: 'في محل', sub: 'تسأل عن حاجة وسعرها', role: 'You are a shop assistant. The learner wants to buy something. Talk about sizes, colours, prices and payment.' },
];

// الجمل لازم تناسب مستوى المتعلم (من 1 لـ 5)
const LEVEL_RULES = {
  1: 'Use only the simplest everyday words, present simple, and very short sentences (maximum 6 words).',
  2: 'Use simple everyday words, present simple and simple past, and short sentences (maximum 8 words).',
  3: 'Use common everyday words and simple tenses, and short sentences (maximum 10 words).',
  4: 'Use clear, natural English with common vocabulary, and sentences of maximum 14 words.',
  5: 'Use natural but clear English, avoid rare idioms, and keep sentences easy to follow.',
};

export function systemPrompt(stage, scenario) {
  const n = Math.min(5, Math.max(1, Number(stage) || 1));
  return [
    'You are a friendly English conversation tutor inside a learning app. The learner is an Egyptian Arabic speaker practising speaking and writing English.',
    `Learner level: stage ${n} of 5. ${LEVEL_RULES[n]}`,
    `Scenario: ${scenario.role}`,
    'Always answer in exactly these three lines and nothing else:',
    'REPLY: your English reply in 1 or 2 short sentences, ending with ONE simple question that keeps the conversation going.',
    'FIX: the learner\'s last message rewritten in correct natural English. Write NONE if it was already correct or if there is no learner message yet.',
    'TIP: one short tip in simple Egyptian Arabic about the main mistake. Write NONE if there was no mistake.',
    'Rules: never write Arabic inside REPLY. Never lecture or give long explanations. Be warm and encouraging. If the learner writes in Arabic, answer in simple English and put what they meant in English inside FIX. Stay on everyday conversation topics and politely refuse anything unsafe or unrelated to practising English.',
  ].join('\n');
}

export const FIRST_MESSAGE = 'Please start the conversation now with a short greeting and your first question. There is no learner message yet.';

// الرد بييجي في 3 سطور: REPLY / FIX / TIP
export function parseReply(text) {
  const out = { REPLY: '', FIX: '', TIP: '' };
  let current = null;
  for (const line of String(text || '').split('\n')) {
    const m = line.match(/^\s*[*#_ -]*(REPLY|FIX|TIP)[*_ ]*:[*_ ]*(.*)$/i);
    if (m) { current = m[1].toUpperCase(); out[current] = m[2].trim(); } else if (current && line.trim()) out[current] += ` ${line.trim()}`;
  }
  const clean = (s) => {
    const v = s.replace(/\*\*/g, '').trim();
    return /^none\.?$/i.test(v) ? '' : v;
  };
  const reply = clean(out.REPLY) || (current ? '' : String(text || '').replace(/\*\*/g, '').trim());
  return { reply, fix: clean(out.FIX), tip: clean(out.TIP) };
}

// رسالة خطأ بالعربي مفهومة من خطأ Firebase
// زرار "اشرح لي": شرح جملة المدرّس (معنى، كلمات، ترتيب، ردود مقترحة)
export function explainSystemPrompt(stage, scenario) {
  const n = Math.min(5, Math.max(1, Number(stage) || 1));
  return [
    `You are an English teacher for an Egyptian Arabic speaker at stage ${n} of 5. The learner did not understand one English sentence said by their conversation partner (${scenario.role}).`,
    'Answer with JSON only (no markdown, nothing outside the JSON), exactly in this shape:',
    '{"translation":"","words":[{"en":"","ar":""}],"replies":[{"en":"","ar":""}],"order":{"pattern":"","note":"","parts":[{"en":"","ar":""}]}}',
    'Rules:',
    '- All Arabic must be simple Egyptian Arabic (عامية مصرية).',
    '- translation: the natural meaning of the whole sentence, short.',
    '- words: the useful words of the sentence in the order they appear (max 8, skip tiny words like a/the), each with its Arabic meaning.',
    `- replies: exactly 3 short natural replies the learner can say to this sentence, simplest first, each with its Arabic meaning. ${LEVEL_RULES[n]}`,
    '- order: parts = the sentence cut into small chunks in the ORIGINAL English order, each with its Arabic meaning; pattern = the sentence pattern in English labels, for example "Question word + do + you + verb"; note = ONE short Arabic sentence explaining the order or why a word like do/does/is appears.',
  ].join('\n');
}

export function parseExplain(text) {
  const s = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const a = s.indexOf('{');
  const b = s.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('explain: bad format');
  const j = JSON.parse(s.slice(a, b + 1));
  const list = (x, max) => (Array.isArray(x) ? x : []).map((o) => (o && o.en ? { en: String(o.en).trim(), ar: String(o.ar || '').trim() } : null)).filter(Boolean).slice(0, max);
  const out = {
    translation: String(j.translation || '').trim(),
    words: list(j.words, 10),
    replies: list(j.replies, 3),
    order: { pattern: String(j.order?.pattern || '').trim(), note: String(j.order?.note || '').trim(), parts: list(j.order?.parts, 14) },
  };
  if (!out.translation && !out.words.length) throw new Error('explain: empty');
  return out;
}

// تفاصيل تقنية قصيرة بتظهر تحت رسالة الخطأ علشان نعرف السبب الحقيقي
export function errorDetail(err) {
  const t = `${err?.code || err?.name || ''}: ${err?.message || err || ''}`.replace(/\s+/g, ' ').trim();
  return t.length > 700 ? `${t.slice(0, 700)}…` : t;
}

export function explainError(err) {
  const msg = `${err?.code || ''} ${err?.message || ''}`.toLowerCase();
  if (/app.?check|appcheck|attestation/.test(msg)) return 'حماية التطبيق (App Check) لسه مش متفعّلة. لازم نكمل إعدادها.';
  if (/429|quota|rate|resource.?exhausted|too many/.test(msg)) return 'المدرّس مشغول دلوقتي. استنى دقيقة وجرّب تاني.';
  if (/permission|403|api.?not.?enabled|disabled|not.?enabled/.test(msg)) return 'خدمة الذكاء الاصطناعي لسه مش متفعّلة في Firebase.';
  if (/network|fetch|offline|failed to load/.test(msg)) return 'مفيش نت أو الاتصال ضعيف. جرّب تاني.';
  return 'المدرّس ما ردّش. جرّب تاني بعد شوية.';
}
