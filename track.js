// عد الزوار والطلبات (Firebase)
const FIREBASE_URL = "https://www.gstatic.com/firebasejs/13.5.1/";
let firebaseReady = null;

// بيتحمّل على جنب عشان المنيو ما يستناش
function loadFirebase(withAuth) {
  if (firebaseReady) return firebaseReady;
  const load = (name) => new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = FIREBASE_URL + name; s.onload = ok; s.onerror = fail;
    document.head.appendChild(s);
  });
  firebaseReady = load("firebase-app-compat.js")
    .then(() => Promise.all([load("firebase-firestore-compat.js"), withAuth ? load("firebase-auth-compat.js") : null]))
    .then(() => { firebase.initializeApp(FIREBASE_CONFIG); return firebase; });
  return firebaseReady;
}

// تاريخ اليوم بتوقيت القاهرة: 2026-01-31
function dayKey(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

// field: "visitors" أو "orders"
function track(field) {
  if (!FIREBASE_CONFIG.apiKey) return Promise.resolve();
  return loadFirebase()
    .then((fb) => fb.firestore().collection("stats").doc(dayKey(new Date()))
      .set({ [field]: fb.firestore.FieldValue.increment(1) }, { merge: true }))
    .catch(() => {}); // العد عمره ما يعطل الطلب
}

// الزائر بيتحسب مرة واحدة في اليوم من نفس الجهاز (صفحة الأدمن مش بتتحسب)
if (document.getElementById("items")) {
  const today = dayKey(new Date());
  let seen = "";
  try { seen = localStorage.getItem("qq-day"); localStorage.setItem("qq-day", today); } catch (e) {}
  if (seen !== today) track("visitors");
}
