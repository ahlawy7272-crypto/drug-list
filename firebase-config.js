// إعدادات Firebase لإشعارات التحديث — مشروع drug-list-4a786
// القيم دي معرفات عامة للموقع، مش مفاتيح سرية.
// ممنوع نهائيًا تحط هنا مفتاح حساب خدمة أو مفتاح سيرفر أو مفتاح خاص.
var FIREBASE_CONFIG = {
  apiKey: "AIzaSyDCUanf6LNRqozHLg7YBFc-bfIa_kCY5RA",
  authDomain: "drug-list-4a786.firebaseapp.com",
  projectId: "drug-list-4a786",
  storageBucket: "drug-list-4a786.firebasestorage.app",
  messagingSenderId: "705746919259",
  appId: "1:705746919259:web:188b38912ccb410d7ec47e"
};
// مفتاح VAPID العام من: Project settings > Cloud Messaging > Web Push certificates
var FIREBASE_VAPID_KEY = "BO05t9NDLMvjSQIU9CpIP9d95OMnU0ESUWw-F1GPRK8A9QyYfMi6hF545xj9NqxzwsvEvL2UGyNc5yWMsmFkpn4";
if (typeof window !== "undefined") {
  window.FIREBASE_CONFIG = FIREBASE_CONFIG;
  window.FIREBASE_VAPID_KEY = FIREBASE_VAPID_KEY;
}
