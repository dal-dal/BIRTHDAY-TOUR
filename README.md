# BIRTHDAY TOUR · The Friendship Road Trip

Sito statico: HTML, CSS, JavaScript e SVG. Nessun backend, servizio esterno, pubblicità o tracciamento.

## Pubblicarlo su GitHub Pages
1. Su GitHub crea un nuovo repository **Public** con un nome neutro (es. `birthday-tour`).
2. Apri **Add file > Upload files** e trascina **il contenuto** di questa cartella, non la cartella stessa: `index.html` deve stare al primo livello. Ogni file è sotto i 25 MB, il limite del caricamento da browser. Se è lento, fallo in due volte (prima tutto tranne `assets/video`, poi il resto).
3. Premi **Commit changes**.
4. Vai in **Settings > Pages**. In *Source* scegli **Deploy from a branch**, poi **main** e **/ (root)**, e salva.
5. Dopo qualche minuto il sito è su `https://TUONOME.github.io/birthday-tour/`.

## Controllare prima di mandare il link
- `?check` in fondo all'indirizzo verifica che tutti i file si aprano e aggiunge il pulsante **SALTA AL FINALE**.
- Manda a Ignasi l'indirizzo **senza** `?check`.

## Cosa modificare
Foto, didascalie, dialoghi, dedica finale e brani sono tutti in **`js/config.js`**, commentato.
Per aggiungere una foto: mettila in `assets/photos/` (JPG, non HEIC) e copia una riga `{ src: ..., caption: ... }` nella tappa giusta.

| File | Contenuto |
|---|---|
| `index.html` | struttura, copertina, comandi |
| `js/config.js` | **testi, foto, musica, video** |
| `js/art.js` | tutte le illustrazioni SVG |
| `js/ticket.js` | **busta iniziale**: durata del conto alla rovescia, anni e frasi |
| `js/world.js` | strada, guida, tappe, segreti |
| `js/finale.js` | palco, pacco, finestra video |
| `js/audio.js` | colonna sonora ed effetti |
| `js/main.js` | partenza e controllo file |
| `css/` | base e comandi, mondo, finale |

## Comandi
- **Telefono:** trascina il dito, oppure usa i pulsanti.
- **Computer:** rotella, trascinamento, frecce; Spazio salta, H suona il clacson, Invio va alla tappa successiva.

## I segreti
Dieci oggetti da toccare: teschio sul muro, gatto metal, UFO, gnomo punk, jukebox, cactus DJ, papera, bagno del festival, tenda, amplificatore al 13.
Da tastiera: ↑ ↑ ↓ ↓ ← → ← → accende il METAL MODE.

I caratteri in `assets/fonts` hanno licenza libera (Metal Mania, Anton, Permanent Marker, Comic Neue).
