# starvagant.com

Sito statico bilingue (IT in `/`, EN in `/en/`). Niente build: HTML + `assets/style.css` + `assets/main.js`.

Pagine: home, corsi (`corsi.html` / `en/courses.html`), chi sono, privacy.

## Tema e librerie
- **Impianto "manuale di volo"**, lo stesso del sito VELS: carta chiara, sezioni numerate (§01…§08) con colonna di etichette a sinistra, griglie a filo sottile, etichette in monospazio, bottoni squadrati. Tema chiaro e scuro automatico (`prefers-color-scheme`); tutti i colori sono variabili in cima a `assets/style.css`.
- **Carta colorata**: ogni servizio, rotta di corso e progetto ha un colore (`--violet`, `--coral`, `--amber`, `--teal`, `--sky`, `--pink`) passato come `--c` sull'elemento. Il testo sopra un colore pieno usa `--on-c`.
- **Gli oblò**: lo spazio (campo stellare su canvas, nebulose, astronauta, asteroide, satelliti) vive solo nei pannelli scuri — l'hero, il blocco contatti e l'illustrazione delle pagine interne — non più su tutta la pagina.
- **Stile illustrazioni "Paper Cut"** (lo stesso dei video): `assets/astronaut.svg`, `asteroid.svg`, `rock-1..3.svg`, `satellite.svg`; nell'hero i satelliti e i frammenti seguono piano il mouse (`assets/main.js`).
- **GSAP 3.12.5 + ScrollTrigger** da cdnjs: entrata dell'hero e comparsa delle sezioni. Se il CDN non risponde il sito resta completo e statico.
- Font: Archivo (variabile in larghezza, titoli e testo) e IBM Plex Mono (etichette) da Google Fonts.

## Anteprima locale
```bash
python -m http.server 8000
# poi apri http://localhost:8000
```
(I percorsi sono assoluti, `/assets/...`: aprire il file con doppio clic non carica lo stile, serve il server.)

## Da completare prima di pubblicare
- [ ] **Modulo contatti**: crea un form gratuito su https://formspree.io e sostituisci `YOUR_FORM_ID` in `index.html` e `en/index.html`.
- [ ] **Email `ciao@starvagant.com`**: attiva l'inoltro gratuito (Cloudflare Email Routing o ImprovMX) verso la tua Gmail. In alternativa sostituisci l'indirizzo in tutti i file.
- [ ] **LinkedIn**: sostituisci `https://www.linkedin.com/in/TUO-PROFILO` in `chi-sono.html` e `en/about.html` (link + JSON-LD).
- [ ] **Foto**: salva `assets/teo.jpg` (formato 4:5) e sostituisci il blocco `.portrait` come indicato nel commento HTML.
- [ ] **Privacy**: completa indirizzo/P.IVA in `privacy.html` e `en/privacy.html` e falla verificare.

## Pubblicazione (GitHub Pages)
1. Crea un repo (es. `starvagant-site`), fai push di questa cartella sul branch `main`.
2. Settings → Pages → Deploy from branch `main` / root. Il file `CNAME` imposta già `starvagant.com`.
3. Dal registrar del dominio aggiungi i record DNS:
   - `A` @ → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` www → `<tuo-utente>.github.io`
4. Attiva "Enforce HTTPS" quando disponibile.

Alternative equivalenti: Cloudflare Pages o Netlify (trascina la cartella).

## SEO / GEO già inclusi
- Dati strutturati JSON-LD: `ProfessionalService` con catalogo servizi, `Person`, `FAQPage`, `ProfilePage`.
- `hreflang` IT/EN, `sitemap.xml`, `robots.txt` aperto ai crawler AI (GPTBot, ClaudeBot, PerplexityBot…).
- `llms.txt`: riassunto del sito pensato per i modelli linguistici.
- Dopo il lancio: registra il sito su Google Search Console e Bing Webmaster Tools e invia la sitemap. Poi usa il tuo tool Share of AI su "Starvagant" come caso studio.
