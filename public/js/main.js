"use strict";

// Rileva l'ambiente dall'hostname del canale Firebase Hosting.
// Canali di anteprima: <project>--dev-<hash>.web.app / <project>--test-<hash>.web.app
// Canale live: <project>.web.app
function detectEnvironment(hostname) {
  if (hostname.includes("--dev-")) return "dev";
  if (hostname.includes("--test-")) return "test";
  if (hostname === "localhost" || hostname === "127.0.0.1") return "locale";
  return "prod";
}

function initCounter() {
  const button = document.querySelector("#counter-btn");
  const value = document.querySelector("#counter-value");
  if (!button || !value) return;

  let count = 0;
  button.addEventListener("click", () => {
    count += 1;
    value.textContent = String(count);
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
