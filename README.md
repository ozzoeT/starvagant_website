# starvagant.com

Sito statico bilingue (IT in `/`, EN in `/en/`). Niente build: HTML + `assets/style.css` + `assets/main.js`.

Pagine: home, corsi (`corsi.html` / `en/courses.html`), chi sono, privacy.

## Tema e librerie
- Tema "spazio viola", unico e scuro. I colori sono variabili CSS in cima a `assets/style.css`.
- **Stile illustrazioni "Paper Cut"** (lo stesso dei video): carta ritagliata con bordo irregolare che cambia forma lentamente, ombre a strati, grana leggera; nessun contorno.
  - `assets/astronaut.svg`: l'astronauta in triciclo (ruote, ondeggiamento, bandierina, sbuffi di polvere); le animazioni si fermano con "riduci movimento".
  - `assets/asteroid.svg`: l'asteroide con cristalli di ametista su cui pedala nell'hero.
  - `assets/rock-1..3.svg`, `assets/satellite.svg`: frammenti e satelliti che fluttuano sullo sfondo e seguono piano il mouse (`assets/main.js`).
- **Sfondo**: nebulose a gradiente morbido + campo stellare su canvas, entrambi in `assets/main.js`.
- **GSAP 3.12.5 + ScrollTrigger** da cdnjs: entrata dell'hero, comparsa delle sezioni allo scroll, astronauta che "pedala via". Se il CDN non risponde il sito resta completo e statico.
- Font: Space Grotesk (titoli) e Inter (testo) da Google Fonts.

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
