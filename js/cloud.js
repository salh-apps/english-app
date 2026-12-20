// الحسابات والدفتر الأونلاين (Firebase). بيشتغل بس لو config.js فيه إعدادات.
const BASE = 'https://www.gstatic.com/firebasejs/13.5.0/';

export async function initCloud(config, extra = {}) {
  const [app, auth, fs] = await Promise.all(['app', 'auth', 'firestore'].map((m) => import(`${BASE}firebase-${m}.js`)));
  const fb = app.initializeApp(config);
  const a = auth.getAuth(fb);
  const db = fs.getFirestore(fb);
  const millis = (t) => t?.toMillis?.() ?? null;

  // المدرّس الذكي (Gemini عن طريق Firebase AI Logic): بيتحمّل أول ما حد يفتحه بس
  let ai;
  let acMod;
  let acInst;
  const loadAI = async () => {
    if (ai) return ai;
    const mod = await import(`${BASE}firebase-ai.js`);
    if (extra.appCheckSiteKey) {
      acMod = await import(`${BASE}firebase-app-check.js`);
      acInst = acMod.initializeAppCheck(fb, { provider: new acMod.ReCaptchaEnterpriseProvider(extra.appCheckSiteKey), isTokenAutoRefreshEnabled: true });
    }
    ai = { mod, inst: mod.getAI(fb, { backend: new mod.GoogleAIBackend() }) };
    return ai;
  };

  return {
    onUser: (cb) => auth.onAuthStateChanged(a, cb),
    signIn: () => auth.signInWithPopup(a, new auth.GoogleAuthProvider()),
    signOut: () => auth.signOut(a),

    // أول دخول: الحساب بيتسجل "مستني الموافقة"
    async ensureProfile(user) {
      const ref = fs.doc(db, 'users', user.uid);
      const snap = await fs.getDoc(ref);
      const name = user.displayName || user.email;
      if (!snap.exists()) {
        await fs.setDoc(ref, { email: user.email, name, approved: false, createdAt: fs.serverTimestamp(), lastSeen: fs.serverTimestamp() });
      } else {
        await fs.updateDoc(ref, { name, lastSeen: fs.serverTimestamp() });
      }
    },
    watchProfile: (uid, cb, onError) => fs.onSnapshot(fs.doc(db, 'users', uid), (s) => cb(s.data() || null), onError),

    // القاعدة في Firebase بتسمح بقراءة المستند ده للمشرف بس
    async isAdmin() {
      try { await fs.getDoc(fs.doc(db, 'meta', 'admin')); return true; } catch { return false; }
    },

    async loadProgress(uid) {
      const s = await fs.getDoc(fs.doc(db, 'progress', uid));
      return s.exists() ? JSON.parse(s.data().data) : null;
    },
    saveProgress: (uid, data, summary) => fs.setDoc(fs.doc(db, 'progress', uid), {
      data: JSON.stringify(data), summary, updatedAt: fs.serverTimestamp(),
    }),

    async listUsers() {
      const [users, progress] = await Promise.all([fs.getDocs(fs.collection(db, 'users')), fs.getDocs(fs.collection(db, 'progress'))]);
      const sums = new Map(progress.docs.map((d) => [d.id, d.data().summary]));
      return users.docs
        .map((d) => ({ uid: d.id, ...d.data(), lastSeen: millis(d.data().lastSeen), summary: sums.get(d.id) }))
        .sort((x, y) => Number(x.approved) - Number(y.approved) || (y.lastSeen || 0) - (x.lastSeen || 0));
    },
    setApproved: (uid, approved) => fs.updateDoc(fs.doc(db, 'users', uid), { approved }),

    // شرح جملة واحدة (طلب لمرة واحدة بدون محادثة) بنفس الموديلات والتبديل عند الزحمة
    async explain(systemInstruction, text, models) {
      const { mod, inst } = await loadAI();
      for (let i = 0; ; i += 1) {
        try {
          const m = mod.getGenerativeModel(inst, { model: models[i], systemInstruction, generationConfig: { maxOutputTokens: 2500, temperature: 0.3, responseMimeType: 'application/json' } });
          return (await m.generateContent(text)).response.text();
        } catch (e) {
          if (i < models.length - 1 && /not found|404|not supported|no longer available|429|quota|resource.?exhausted|overloaded|unavailable|503/i.test(`${e?.code} ${e?.message}`)) continue;
          throw e;
        }
      }
    },

    // تشخيص: بنطلب توكن App Check بنفسنا علشان نعرف سبب الرفض بالظبط
    async diagnose() {
      try {
        if (!acInst) return 'appcheck: not initialised (no site key or SDK not loaded)';
        const r = await acMod.getToken(acInst, true);
        return `appcheck: token OK (${String(r?.token || '').length} chars)`;
      } catch (e) {
        return `appcheck: ${e?.code || e?.name || ''}: ${e?.message || e}`;
      }
    },

    // محادثة جديدة: لو الموديل الأول مش موجود بنجرّب اللي بعده
    async startTutor(systemInstruction, models) {
      const { mod, inst } = await loadAI();
      let i = 0;
      let chat;
      const open = (history) => {
        chat = mod.getGenerativeModel(inst, { model: models[i], systemInstruction, generationConfig: { maxOutputTokens: 1024, temperature: 0.7 } })
          .startChat(history && history.length ? { history } : undefined);
      };
      open();
      return {
        async send(text) {
          for (;;) {
            try {
              return (await chat.sendMessage(text)).response.text();
            } catch (e) {
              // الموديل مش موجود أو وصل للحد أو زحمة: نجرّب اللي بعده ونكمل بنفس المحادثة
              if (i < models.length - 1 && /not found|404|not supported|no longer available|429|quota|resource.?exhausted|overloaded|unavailable|503/i.test(`${e?.code} ${e?.message}`)) {
                let history = [];
                try { history = await chat.getHistory(); } catch { /* محادثة جديدة */ }
                i += 1;
                open(history);
                continue;
              }
              throw e;
            }
          }
        },
      };
    },
  };
}
