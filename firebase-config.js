// إعدادات Firebase لإشعارات التحديث — املأ القيم من مشروعك
// الدليل خطوة بخطوة: push-setup.md
// القيم دي معرفات عامة للموقع، مش مفاتيح سرية.
// ممنوع نهائيًا تحط هنا مفتاح حساب خدمة أو مفتاح سيرفر أو مفتاح خاص.
var FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
// مفتاح VAPID العام من: Project settings > Cloud Messaging > Web Push certificates
var FIREBASE_VAPID_KEY = "";
if (typeof window !== "undefined") {
  window.FIREBASE_CONFIG = FIREBASE_CONFIG;
  window.FIREBASE_VAPID_KEY = FIREBASE_VAPID_KEY;
}
