import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getFirestore,
  doc,
  onSnapshot,
  setDoc,
  increment,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Configurazione web pubblica del progetto Firebase "homepage-prova".
// Non è una credenziale segreta: l'accesso ai dati è governato dalle
// regole di sicurezza Firestore (vedi firestore.rules nel repository).
const firebaseConfig = {
  apiKey: "AIzaSyAsw0B7h-CqElJROLGPmnBwWihec2ndLMI",
  authDomain: "homepage-prova.firebaseapp.com",
  projectId: "homepage-prova",
  storageBucket: "homepage-prova.firebasestorage.app",
  messagingSenderId: "327370085887",
  appId: "1:327370085887:web:6e4139eca7af91402003ca",
};

// Rileva l'ambiente dall'hostname del canale Firebase Hosting.
// Canali di anteprima: <project>--dev-<hash>.web.app / <project>--test-<hash>.web.app
// Canale live: <project>.web.app
function detectEnvironment(hostname) {
  if (hostname.includes("--dev-")) return "dev";
  if (hostname.includes("--test-")) return "test";
  if (hostname === "localhost" || hostname === "127.0.0.1") return "locale";
  return "prod";
}

// Contatore globale salvato in Firestore (documento counters/global).
// Ogni click incrementa il documento; onSnapshot aggiorna la pagina
// in tempo reale per tutti i visitatori.
function initCounter() {
  const button = document.querySelector("#counter-btn");
  const value = document.querySelector("#counter-value");
  if (!button || !value) return;

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const counterRef = doc(db, "counters", "global");

  onSnapshot(
    counterRef,
    (snapshot) => {
      const count = snapshot.exists() ? snapshot.data().count : 0;
      value.textContent = String(count);
    },
    (error) => {
      console.error("Lettura contatore fallita:", error);
      value.textContent = "—";
    },
  );

  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      await setDoc(counterRef, { count: increment(1) }, { merge: true });
    } catch (error) {
      console.error("Incremento contatore fallito:", error);
    } finally {
      button.disabled = false;
    }
  });
}

function init() {
  const badge = document.querySelector("#env-badge");
  if (badge) badge.textContent = detectEnvironment(window.location.hostname);

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  initCounter();
}

document.addEventListener("DOMContentLoaded", init);
