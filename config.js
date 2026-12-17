// إعدادات التطبيق.
// الإعدادات دي عامة ومش سرية (بتتحمي بقواعد الأمان في Firebase مش بإخفائها).
export default {
  firebase: {
    apiKey: 'AIzaSyC2vY_InzY2H2kSVxMjVnxsTLoqNIIYyRw',
    authDomain: 'english-app-de24d.firebaseapp.com',
    projectId: 'english-app-de24d',
    storageBucket: 'english-app-de24d.firebasestorage.app',
    messagingSenderId: '169322835864',
    appId: '1:169322835864:web:758bed36bd31c13c9a45ed',
  },
  // المدرّس الذكي (Gemini): بيتفعّل لما نخلّص إعداده في Firebase
  tutor: false,
  // مفتاح reCAPTCHA بتاع App Check (عام برضه)
  appCheckSiteKey: null,
};
