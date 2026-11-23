# Regalo Loop 🎁

Web app statica con swipe verticale a senso unico, loop e una schermata regalo da 600 euro.

## Pubblicazione con GitHub Pages
1. Crea un repository **pubblico** GitHub con un nome poco riconoscibile.
2. Carica nella root del repository **solo** `index.html`, `style.css`, `app.js`, `messages.js` e `.nojekyll`. Non caricare `editor.html`.
3. Apri `Settings` → `Pages` → `Build and deployment` → `Deploy from a branch` → `main` → `/(root)` → `Save`.
4. Il sito sarà su `https://TUO-USERNAME.github.io/NOME-REPOSITORY/`.
5. Apri quel link dal telefono e crea il QR con il generatore QR del browser o uno strumento QR affidabile. Nel QR inserisci l'URL finale GitHub Pages, non il link del repository.
6. Prova tutto da un altro telefono prima di stampare. Il QR non deve cambiare se aggiorni le frasi.

## Modifica degli insulti
- Tieni `editor.html` sul computer nella stessa cartella di `messages.js`.
- Apri `editor.html` nel browser (se il browser blocca gli script da file locali, esegui `python3 -m http.server 8000` e visita `http://localhost:8000/editor.html`).
- Modifica i testi e premi **Scarica messages.js**.
- Su GitHub sostituisci `messages.js` con il file scaricato, fai commit e attendi la pubblicazione.
- La schermata regalo si modifica dall'editor come le altre.

## Attenzione
- È un sito statico: ogni persona può vedere il sorgente e scoprire il regalo. Il loop è una gag, non un blocco di sicurezza.
- Se il browser ricarica, il percorso riparte dalla prima schermata. Non c'è contatore visibile.
- Lo swipe funziona verso l'alto; il ritorno all'inizio avviene dopo l'ultima schermata.
