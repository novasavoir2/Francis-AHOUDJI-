// firebase-config.js
// Ne pas modifier — les clés sont celles du projet portfolio-francis-ahoudji

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB78V3Rn4qew0xzr_9bqyDe7T3hd_exWPs",
  authDomain: "portfolio-francis-ahoudji.firebaseapp.com",
  projectId: "portfolio-francis-ahoudji",
  storageBucket: "portfolio-francis-ahoudji.firebasestorage.app",
  messagingSenderId: "710683447815",
  appId: "1:710683447815:web:9635a372747e4dbe1810a2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
