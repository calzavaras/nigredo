# Site Guardrails

Diese Regeln sichern die technische Qualität der Website ab, ohne das sichtbare Design zu verändern.

## Build

- `npm run build` minifiziert zuerst `src/scripts/main.js` nach `static/main.min.js`.
- Danach baut Astro nach `public/`.
- Anschliessend ergänzt `scripts/enrich-sitemap.mjs` die Bild-Sitemap.
- `scripts/update-csp.mjs` aktualisiert die CSP-Hashes in Quell- und Deploy-`.htaccess`.
- Danach validiert `scripts/validate-site.mjs` den generierten Output.
- IndexNow bleibt bei lokalen Builds deaktiviert; eine Übermittlung ist nur nach dem Upload sinnvoll.

## Automatisch geprüfte Regeln

- `html lang="de-CH"`
- moderner `viewport`
- `title`, `description`, `canonical`
- kompakte Seitentitel und eindeutige Titel/Descriptions
- Canonical-URL passend zur tatsächlich gebauten Route
- `hreflang="de-CH"` und `x-default`
- Open Graph und Twitter Cards
- genau eine `H1`
- JSON-LD vorhanden und mit der Canonical-URL der Seite verknüpft
- keine `SearchAction`, solange keine Suche existiert
- `img` mit `width`, `height` und `alt`
- Mobile-Menü mit `aria-label`, `aria-controls` und `aria-expanded`
- vollständige Sitemap-Parität ohne `noindex`- oder verwaiste URLs
- funktionierende interne Links und mindestens ein interner Verweis auf jede indexierbare Seite
- CSP-Freigaben für sämtliche Inline-Skripte und identische Quell-/Deploy-`.htaccess`
- explizite Freigabe der zentralen OpenAI-Crawler in `robots.txt`
- Verlinkung von `llms.txt` und `llms-full.txt` im Dokumentkopf
- Trailing-Slash-Konsistenz in `llms.txt` und `llms-full.txt`

## Inhalte und Struktur

- Hauptseiten sollen visuell stabil bleiben.
- Bewegung folgt dem Abschnitt «Bewegung (Motion-System)» weiter unten.
- Seitenkopf (`.page-hero`), Abschnittsköpfe (`.home-head`), Projektkarten (`.work-card`),
  offene Karten (`.open-card`) und der Abschluss (`.section-cta`) kommen zentral aus
  `src/styles/stil-2026.css`. Neue Seiten nutzen diese Bausteine statt eigener Varianten.
- Dekorative Grafiken mit Fantasie-Inhalt tragen `aria-hidden` und `data-nosnippet`.
- Jede H1 einer Haupt- oder Detailseite beginnt mit einer sichtbaren Themenzeile
  (`<span class="hero-topic">Suchbegriff<span class="hero-topic__sep">: </span></span>`), danach
  folgt der Slogan. Die Themenzeile trägt den Suchbegriff der Seite, keine `reveal-line` und keine
  Verlaufsklasse. Title, Themenzeile und `WebPage.name` gehören zusammen.
- Umbrüche in Überschriften immer als `<br> <span>` (mit Leerzeichen), sonst kleben die Sätze im
  Textmodell zusammen. Der Cookie-Bereich enthält keine Überschriften. Beides prüft der Validator.
- Keyword-Karte, Title- und Description-Regeln: `docs/seo-geo-plan.md`.

## Bei Änderungen

- Nach Anpassungen an `src/scripts/main.js` immer neu bauen, damit `static/main.min.js` synchron bleibt.
- Neue Seiten sollen die vorhandenen Layout- und Meta-Konventionen übernehmen.
- Neue Bild-Assets auf Dimensionen, `alt`-Text und passendes Ladeverhalten prüfen.

## Bewegung (Motion-System)

Leitidee: «Aus der Skizze in die Form, aus dem Dunkel ins Spektrum». Es gibt genau fünf
Bausteine: Skizzenrahmen (`[data-sketch]`), Lichtband im Kopfbereich (WebGL), Massstab,
Hervortreten (Scroll und Laden) und fliessende Seitenwechsel (native View Transitions).
Prüffrage für jede neue Bewegung: Gibt sie Orientierung oder trägt sie die Leitidee? Sonst weglassen.

- Werte: `--ease-out`, `--ease-expo`, `--ease-move`, `--ease-snap`, `--dur-1` bis `--dur-4`,
  `--stagger` in `:root` von `global.css`. Regeln in `src/styles/motion.css`, Skripte in
  `src/scripts/motion/`. Keine neuen Abhängigkeiten für Bewegung.
- Animiert werden nur `transform`, `opacity`, `translate`, `scale`, `rotate`, `clip-path` und
  `stroke-dashoffset`. Ausnahmen: Farbzündung der Hero-Titel (`--ignite`) und `block-size` beim
  Öffnen von `<details>`. Hat ein Element bereits ein `transform`, neue Bewegung über die
  Einzel-Eigenschaften oder ein anderes Element. Kein dauerhaftes `will-change`.
- Reduzierte Bewegung: Hervortreten und Skizzenrahmen nur als kurze Überblendung, Lichtband als
  Standbild, keine View Transitions. Lade- und scrollgekoppelte Animationen stehen in
  `@media (prefers-reduced-motion: no-preference)`, scrollgekoppelte zusätzlich in `@supports`.
  Die globale Regel kürzt Animationen auf 0.001 ms; sanfte Überblendungen brauchen eine eigene
  Dauer mit `!important`.
- Dauerschleifen gibt es nur für Lichtband, Hero-Bühne und Leistungsvisuals. Alle pausieren
  ausserhalb des sichtbaren Bereichs und bei verborgenem Tab; der Pause-Schalter der Bühne hält
  Bühne und Lichtband an (WCAG 2.2.2).
- Ohne JavaScript ist jeder Inhalt sichtbar: unsichtbare Ausgangszustände hängen an
  `html.js-reveal` oder sind CSS-Animationen mit `backwards`-Füllung.
- `data-reveal="group"` steht immer zusammen mit `fade-up` auf demselben Element.
- Hero-Titel: je Zeile `.reveal-line > .reveal-line__in`, Verlaufsklasse auf dem inneren Span;
  Kopfelemente tragen `data-reveal-load` mit Verzögerung `--d`. Nur innerhalb der Heros, keine
  `reveal-line` in H2.
- Skizzenrahmen nur an Schlüsselstellen (Projektbilder und Leistungsfläche der Startseite,
  Porträt, Kontaktformular), nie auf Textkarten.
- Je Detailseite genau ein Element mit `view-transition-name` (das Titelbild). In Listen setzt
  `nav.js` den Namen erst beim Verlassen der Seite (`pageswap`).
- Lichtband: halbe Auflösung, höchstens 30 Bilder pro Sekunde, nur im sichtbaren Kopfbereich;
  unter 861 px und bei reduzierter Bewegung nur Standbilder.
- CSP: keine Inline-Skripte; neue Skripte gehören ins Bundle. Shader stehen als Zeichenketten im
  Bundle, es wird kein `eval` benötigt.
- Budget: `main.min.js` höchstens 7 kB gzip mehr als vor dem Redesign (5.5 kB), CLS unverändert.
- Vor zentralen CSS-Änderungen in den `.astro`-Dateien nach dem Selektor suchen: gekapselte
  Seitenstile gewinnen gegen `motion.css` und `stil-2026.css`.
