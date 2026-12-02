import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyAWOcQ8tSMpGuh6eIcgrH76Sn_0NOrdDSM",
  authDomain: "sistema-autenticacion-ia.firebaseapp.com",
  projectId: "sistema-autenticacion-ia",
  storageBucket: "sistema-autenticacion-ia.firebasestorage.app",
  messagingSenderId: "851606842234",
  appId: "1:851606842234:web:e217897d0f2486bddf84c3"
};

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("TU_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("TU_")
  );
}

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured()) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
