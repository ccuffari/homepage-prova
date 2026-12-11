# Homepage di prova — GitHub × Firebase Hosting

Prova tecnica: homepage statica con best practice HTML/CSS/JS, tre branch
(`dev`, `test`, `prod`) e deploy automatico su Firebase Hosting tramite
GitHub Actions.

## Struttura

- `public/index.html` — markup semantico e accessibile
- `public/css/styles.css` — custom properties, dark mode, responsive
- `public/js/main.js` — vanilla JS, badge ambiente, contatore
- `firebase.json` — configurazione Hosting (cleanUrls, cache headers)
- `.github/workflows/` — un workflow per branch

## Deploy

| Branch | Workflow | Canale Firebase |
|--------|----------|-----------------|
| `dev`  | `deploy-dev.yml`  | anteprima `dev` |
| `test` | `deploy-test.yml` | anteprima `test` |
| `prod` | `deploy-prod.yml` | live |

### Secret richiesti nel repository GitHub

- `FIREBASE_SERVICE_ACCOUNT` — JSON del service account Firebase
  (ruolo Firebase Hosting Admin), generato da Firebase Console →
  Impostazioni progetto → Account di servizio
- `FIREBASE_PROJECT_ID` — ID del progetto Firebase

## Flusso di lavoro

1. Sviluppo su `dev` → anteprima automatica
2. PR `dev` → `test` per la verifica
3. PR `test` → `prod` per la pubblicazione live
