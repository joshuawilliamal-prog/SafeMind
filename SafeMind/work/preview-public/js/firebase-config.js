// ============================================================
//  firebase-config.js – Configuração central do Firebase (SafeMind)
//  Usando módulos web CDN oficiais (compatível com navegador)
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth }       from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore }  from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBt_QiFycYK18QipIhKXt-E7xv34tLWED8",
  authDomain: "safemind-eec91.firebaseapp.com",
  projectId: "safemind-eec91",
  storageBucket: "safemind-eec91.firebasestorage.app",
  messagingSenderId: "956312736623",
  appId: "1:956312736623:web:e173a89e8bd129b1d78e9a",
  measurementId: "G-MJT27WBXQD"
};

// Inicialização do Firebase
const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
export { app };
