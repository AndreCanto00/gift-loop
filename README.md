# Gift Loop — versione 20 schermate

Web app statica con **20 schermate**, swipe verticale a senso unico e loop. Il regalo da 600 € è nella **schermata 19** (indice 18) e la 20 è l'ultima presa in giro prima del reset.

## Aggiornamento del repository esistente

Repository: https://github.com/AndreCanto00/gift-loop

Sostituisci nella root del repository i file: `index.html`, `style.css`, `app.js`, `messages.js`. Se vuoi le foto, crea la cartella `photos/` e caricale lì. `editor.html` va tenuto SOLO in locale.

Metodo da Mac (se hai già Git):

```bash
git clone https://github.com/AndreCanto00/gift-loop.git
cd gift-loop
# Copia qui i quattro file aggiornati dall'archivio ZIP
# Per le foto, crea photos e inseriscile qui
mkdir -p photos
git add index.html style.css app.js messages.js photos
git commit -m "20 schermate, cruciverba e foto opzionali"
git push origin main
```

Oppure carica/sostituisci i file su GitHub via browser e fai commit. Non occorre rigenerare il QR code.

## Come aggiungere foto

1. Carica immagini JPG/PNG/WebP in una cartella `photos/` nella root (per esempio `photos/tremiti.jpg`).
2. Apri `editor.html` sul computer nella stessa cartella di `messages.js` (se occorre usa `python3 -m http.server 8000` e apri `http://localhost:8000/editor.html`).
3. Nel campo **Foto** della schermata desiderata digita `photos/tremiti.jpg`.
4. Premi **Scarica messages.js** e sostituisci il file su GitHub.
5. Ricorda di caricare anche i file immagine nella cartella `photos/` di GitHub.

Se vuoi cambiare solo le frasi, puoi modificare direttamente `messages.js` su GitHub, preservando le virgolette e i campi JSON.

## Sito e QR code

Il sito (una volta abilitato GitHub Pages) è https://andrecanto00.github.io/gift-loop/
Il QR code già stampato per questo URL continua a funzionare.

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). Dopo il push verifica il deployment su Actions/Pages.

## Note

- Non pubblicare foto private senza il permesso delle persone ritratte.
- Nessuna barra di avanzamento. La navigazione torna automaticamente alla prima schermata dopo l'ultima.
- Il codice è pubblico: il destinatario può tecnicamente ispezionare i testi e scoprire il regalo.
