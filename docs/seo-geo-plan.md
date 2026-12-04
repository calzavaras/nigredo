# SEO- und GEO-Optimierung «Redesign» (Fassung 2, umgesetzt in 1.20.1)

Stand: 04.12.2026, Branch `redesign/motion` (Worktree `nigredo-redesign`, Commit `af526d7`, Version 1.20.0).
Ziel: Header (Title, Description, OG), H1, H2, URLs, strukturierte Daten und KI-Lesbarkeit auf
Agenturniveau abstimmen, ohne Markenstimme und Gestaltung zu beschädigen.

## 0. Ausgangslage (Ist-Analyse aus dem gebauten `public/`)

Stark (bleibt): Canonical, hreflang, OG/Twitter, Sitemap mit lastmod, Bild-Sitemap, robots.txt mit
getrennter Freigabe für Such- und Trainings-Crawler, llms.txt, JSON-LD-Graph (WebSite,
ProfessionalService/Organization, Person, BreadcrumbList, FAQPage, SoftwareApplication),
Antwort-zuerst auf FAQ-Seiten, genau eine H1, Validator ohne Warnung.

Schwächen:

1. **H1 ohne Suchbegriff** auf allen Hauptseiten (reine Slogans): «Ich arbeite weiter, wo andere
   aufhören.», «Was digital noch fehlt, entwickle ich.», «Bring mir die Idee …», «Ein Mensch.
   1001 Ideen.», «Nicht nur gedacht. Wirklich gemacht.». Google und KI-Systeme lesen die H1 als
   stärkstes Themensignal der Seite; heute fehlen dort Webdesign, Website, Software, KI, St. Gallen.
2. **Zusammengeklebte Überschriften**: `Drei Projekte.<br><span>Keine…` ergibt im Textmodell
   «Projekte.Keine». Betrifft rund 25 H1/H2 (Fallstudien-H1, CTA-H2, Abschnitts-H2).
3. **Cookie-Banner und -Dialog liefern auf jeder Seite zwei H2 und zwei H3** («Deine Daten. Deine
   Entscheidung.», «Cookie-Einstellungen», …). Das verwässert die Gliederung aller 32 Seiten.
4. **Title-Tags** teils ohne Haupt-Suchbegriff «Webdesign» / «Website erstellen lassen»; Startseite
   und Lösungen konkurrieren mit fast gleichem Titel («Websites, KI …» / «Websites, Software und KI»).
5. **FAQ: URL, Title und H1 stimmen teils nicht überein** (z. B. Slug `wie-lange-dauert-die-erstellung-
   einer-professionellen-website`, H1 «Wie schnell kann ein Projekt umgesetzt werden?»).
6. Abschnitts-H2 der Startseite und Lösungen ohne Themenbegriff («Was ich möglich mache.»,
   «Eine Form, die man versteht und behält.»).
7. FAQ-Übersicht ohne `WebPage`/`CollectionPage`-Knoten; llms.txt mit `Last-Updated: 2026-10-28`.
8. Keine sichtbare Aktualisierungsangabe auf FAQ-Seiten (Frische-Signal für KI-Antworten).

## 1. Grundsätze

- Quellen: Google «AI features and your website» (KI-Suche = SEO-Grundlagen, keine Spezial-Markups,
  kein Pflicht-llms.txt), Methodik der Skills `claude-seo` (AgriciDaniel), `geo-seo-claude`
  (zubair-trabzada) und `skills-ws/seo-geo` als Prüfraster. Fremde Skills werden nicht installiert.
- Markenstimme bleibt: Slogans bleiben sichtbar und gross. Der Suchbegriff kommt als **Themenzeile
  innerhalb der H1** dazu (kleine Zeile über dem Slogan, gestaltet wie der vorhandene Kicker). Kein
  Keyword-Stuffing, keine versteckten Texte: die Themenzeile ist sichtbar.
- **URLs bleiben unverändert.** Die Slugs sind sprechend, kurz genug und bereits indexiert; jede
  Änderung kostet Signale und braucht 301-Weiterleitungen. Abweichungen werden umgekehrt gelöst:
  Title und H1 werden an die Suchabsicht des Slugs angeglichen.
- Title ≤ 60 Zeichen, Muster «Suchbegriff | Nigredo»; Description 120–158 Zeichen, Antwort zuerst,
  mit Nutzen und Ort. Jede Seite hat ein eigenes Haupt-Suchthema (keine Kannibalisierung).
- Nur sichtbare Inhalte in strukturierte Daten; Schema-Namen spiegeln den neuen Title.
- Keine neue Abhängigkeit, kein Eingriff in Motion-System, Formular oder Backend.

## 2. Keyword-Karte (ein Hauptthema je URL)

| URL | Hauptthema | Nebenthemen |
| --- | --- | --- |
| `/` | Webdesign, Software und KI in St. Gallen | Websites erstellen lassen, digitale Produkte, Ostschweiz |
| `/digitale-loesungen/` | Leistungen: Websites, Software, KI-Lösungen | Webentwicklung, KI für KMU, Fixpreis, Markenauftritt |
| `/referenzen/` (+ Seite 2/3) | Referenzen Webdesign und Software | Praxiswebsites, macOS-App, lokale KI |
| `/marco-calzavara/` | Marco Calzavara, Gründer Nigredo | Full Stack Developer St. Gallen |
| `/kontakt/` | Website- oder Softwareprojekt anfragen | Offerte, Erstgespräch |
| `/haeufige-fragen/` | Fragen zu Website-Kosten, Dauer, KI | — |
| FAQ-Einzelseiten | je eine Frage = Suchanfrage | siehe Abschnitt 4 |
| Fallstudien | Projekttyp + Branche | siehe Abschnitt 5 |

## 3. Hauptseiten (Soll)

Format: Title · Description · H1 (Themenzeile + Slogan) · H2-Änderungen.

### Startseite `/`
- Title: `Webdesign, Software und KI in St. Gallen | Nigredo` (51)
- Description: `Nigredo erstellt individuelle Websites, Software und KI-Lösungen für Selbstständige und KMU. Persönlich geführt von Marco Calzavara in St. Gallen.` (≈150)
- H1: Themenzeile `Webdesign, Software und KI aus St. Gallen` + Slogan «Ich arbeite weiter, wo andere aufhören.»
  (ersetzt das bisherige `<p class="home-hero__intro">Digitale Produkte aus St. Gallen</p>`, gleiche Optik).
- H2: «Drei Projekte. Keine Trockenübung.» → `Ausgewählte Referenzen. Keine Trockenübung.`;
  «Was ich möglich mache.» → `Websites, Software und KI. Was ich möglich mache.`;
  «Direkt mit mir. Von der Idee bis zur Umsetzung.» bleibt (Leerzeichen korrigiert).
- H3 Leistungen: `Websites mit einer klaren Aufgabe.` bleibt; `Werkzeuge für konkrete Arbeit.` →
  `KI und Software für konkrete Arbeit.`; `Ein Auftritt mit eigener Stimme.` → `Marke und Inhalt mit eigener Stimme.`
- Schema `WebPage.name` = neuer Title.

### Lösungen `/digitale-loesungen/`
- Title: `Leistungen: Websites, Software und KI-Lösungen | Nigredo` (56)
- Description: `Individuelle Websites, Webentwicklung, Software und KI-Lösungen für KMU und Selbstständige: persönlich konzipiert und zum Fixpreis umgesetzt in St. Gallen.` (≈155)
- H1: Themenzeile `Websites, Software und KI-Lösungen` + Slogan «Was digital noch fehlt, entwickle ich.»
- H2 Leistungskarten: `Websites, die nicht nur herumstehen.` bleibt (enthält Begriff);
  `KI und Software für echte Aufgaben.` bleibt; `Eine Form, die man versteht und behält.` →
  `Marke, Inhalt und Struktur, die man versteht.`;
  `Vom Gedanken zum Produkt. Ohne unnötige Ehrenrunde.` → `So läuft die Zusammenarbeit. Ohne unnötige Ehrenrunde.`
- Schema: je Service `serviceType`, `areaServed`, `provider`; Name mit sichtbarem Text abgleichen.

### Referenzen `/referenzen/`, `/referenzen/seite/2|3/`
- Title S.1: `Referenzen: Websites, Software und KI-Projekte | Nigredo` (56)
- Title S.2/3: `Referenzen Seite 2: Websites und Software | Nigredo`, `Referenzen Seite 3: Software und Tools | Nigredo`
- H1: Themenzeile `Referenzen für Websites, Software und KI` (S. 2/3: `… Seite 2`) + Slogan.
- H2 Projektkarten bleiben (Projektname + Typ, bereits gut).

### Über mich `/marco-calzavara/`
- Title bleibt `Marco Calzavara | Unternehmer und Gründer von Nigredo` (Name ist das Suchthema).
- H1: Themenzeile `Marco Calzavara, Gründer von Nigredo` + Slogan «Ein Mensch. 1001 Ideen.»
- H2 `Marco Calzavara` (in der Bildlegende) → kein Heading mehr (`<p>` mit gleicher Optik), da
  der Name in die H1 wandert; `Was meine Arbeit antreibt.` bleibt.

### Kontakt `/kontakt/`
- Title: `Kontakt: Website- oder Softwareprojekt anfragen | Nigredo` (56)
- Description: `Website, Software oder KI-Idee besprechen: Schreib Marco Calzavara in St. Gallen direkt. Persönliche Antwort mit einer ehrlichen ersten Einschätzung.` (≈148)
- H1: Themenzeile `Projekt anfragen` + Slogan «Bring mir die Idee. Sie darf noch Ecken haben.»

### Häufige Fragen `/haeufige-fragen/`
- Title: `Häufige Fragen zu Website-Kosten, Dauer und KI | Nigredo` (56)
- H1: Themenzeile `Häufige Fragen` + bisheriger Slogan (Leerzeichen korrigiert).
- H2 an die Einzelseiten-H1 anpassen (siehe 4). Schema ergänzt um `WebPage` mit `mainEntity`.

### Impressum, Datenschutz
- Unverändert (Titel bereits korrekt), nur Gliederungsbereinigung durch Punkt 6.

## 4. FAQ-Einzelseiten (URL bleibt, Title/H1 folgen der Suchabsicht)

| Slug | H1 neu | Title neu |
| --- | --- | --- |
| was-kostet-eine-professionelle-website | Was kostet eine professionelle Website? | Was kostet eine Website in der Schweiz? \| Nigredo |
| wie-lange-dauert-die-erstellung-einer-professionellen-website | Wie lange dauert die Erstellung einer Website? | Wie lange dauert es, eine Website zu erstellen? \| Nigredo |
| kann-ich-meine-professionelle-website-selbst-bearbeiten-und-pflegen | Kann ich meine Website selbst bearbeiten und pflegen? | Website selbst bearbeiten und pflegen? \| Nigredo |
| brauche-ich-eine-individuelle-website-oder-reicht-ein-baukasten | bleibt | bleibt |
| wird-meine-website-bei-google-gefunden | bleibt | bleibt |
| was-kostet-der-laufende-betrieb-einer-website | Was kostet der laufende Betrieb einer Website? | Laufende Kosten einer Website: Hosting und Pflege \| Nigredo |
| was-muss-meine-website-beim-datenschutz-beachten | bleibt | bleibt |
| arbeitest-du-allein | bleibt | bleibt |
| kann-eine-anwendung-vollstaendig-lokal-betrieben-werden | Kann eine Anwendung vollständig lokal laufen? | Lokale Software und KI ohne Cloud? \| Nigredo |
| muss-meine-idee-bereits-ausgearbeitet-sein | Muss meine Idee schon ausgearbeitet sein? | Muss meine Idee schon ausgearbeitet sein? \| Nigredo |
| was-bedeuten-mehrere-hundert-ki-agenten | Was bedeuten mehrere hundert KI-Agenten? | bleibt sinngemäss |
| wem-gehoeren-code-daten-und-zugaenge | Wem gehören Code, Daten und Zugänge? | Wem gehören Code, Daten und Zugänge? \| Nigredo |

Dazu je Seite: Frage im FAQPage-Schema = H1; Breadcrumb-Name = H1; Antwortabsatz bleibt erster
Absatz; sichtbare Zeile «Aktualisiert am …» unter der Antwort, identisch mit `dateModified`;
Verwandte-Fragen-Links und llms.txt erhalten die neuen Fragen.

## 5. Fallstudien `/referenzen/*`

- Title bleiben (bereits Projekt + Typ + Branche). Feinschliff: `HappyPath: Website für TextRoom`
  → `HappyPath: dreisprachige Website für TextRoom | Nigredo`; `KI-Voice-Agent für IV-Stellen`
  → `KI-Voice-Agent: Sprachassistent für IV-Stellen | Nigredo`.
- H1: Themenzeile = Projekttyp (z. B. `Referenz: lokales KI-Wissenssystem`) + Slogan; Leerzeichen
  zwischen Slogan-Zeilen korrigieren («Mentra. Wissen aus Videos.»).
- CTA-H2 mit Zeilenumbruch: Leerzeichen korrigieren.

## 6. Globale Gliederung

- Cookie-Banner/-Dialog: `h2`/`h3` → `p`/`strong` mit unveränderter Optik und IDs (aria-labelledby
  bleibt gültig), Banner und Dialog erhalten `data-nosnippet`.
- Alle `<br>` in Überschriften erhalten ein Leerzeichen davor (Textmodell «A. B.» statt «A.B.»).
- Neuer Validator-Check in `scripts/validate-site.mjs`: H1/H2-Text ohne «.Großbuchstabe»-Klebung,
  keine Headings in `cookie-banner`/`cookie-dialog`.

## 7. Strukturierte Daten und Entitäten

- `Organization`: `email` und `contactPoint` (nur wenn im Impressum sichtbar), `knowsLanguage`,
  `slogan` («Ich arbeite weiter, wo andere aufhören.»).
- `WebPage.name` je Seite = Title; `dateModified` der geänderten Seiten = 2026-12-04.
- FAQ-Übersicht: `CollectionPage`/`WebPage` mit `mainEntity` → FAQPage.
- Keine Fantasie-Bewertungen, kein `AggregateRating`, keine `SearchAction`.

## 8. KI-Suche (GEO)

- llms.txt / llms-full.txt: `Last-Updated: 2026-12-04`, neue Titel und Fragen, kurze Faktenzeilen
  (Leistungen, Zielgruppe, Ort, Fixpreis, Antwortzeit) als zitierfähige Sätze.
- Lösungen-Seite: erster Absatz als eigenständige Definition (wer, was, für wen, wo), damit er als
  Antwortpassage zitierbar ist.
- robots.txt bleibt (OAI-SearchBot, Claude-SearchBot, PerplexityBot erlaubt; Training getrennt).

## 9. Sitemap

- `lastmod` 2026-12-04 für alle inhaltlich geänderten URLs in `astro.config.mjs`.

## 10. Prüfung

- `npm run build` (Validator), Extraktionsskript vorher/nachher, Sichtprüfung der Heros (Desktop
  und Mobil) im Browser, Längenprüfung Title/Description, JSON-LD-Parse aller Seiten.
- Version: Patch-Bump `1.20.0` → `1.20.1` (sichtbare Überschriften, SEO-relevant).

## 11. Ergebnis der Gegenprüfung (Fassung 2, verbindlich vor Abschnitt 3 bis 9)

Zwei unabhängige Prüfungen (SEO-Strategie, Technik/Risiko). Wo sie von den Abschnitten oben
abweichen, gilt dieser Abschnitt.

Strategie:
- Kannibalisierung aufgelöst: Startseite besetzt Ort und Marke (`Webdesign St. Gallen: Websites, Software, KI | Nigredo`),
  Lösungen die Kaufabsicht (`Website erstellen lassen, Software und KI | Nigredo`), ohne Präfix «Leistungen:».
- «Webdesign» kommt zusätzlich einmal natürlich in den sichtbaren Einleitungstext der Startseite.
- Descriptions: Ort und Nutzen in den ersten rund 100 Zeichen (mobile Kürzung bei etwa 120).
- FAQ Kosten: Title ohne Schweiz-Preisversprechen (`Was kostet eine Website? Preis und Faktoren | Nigredo`),
  weil die Seite keine CHF-Beträge nennt. Ein echter CHF-Rahmen wäre die stärkste zitierfähige
  Passage, braucht aber Marcos Freigabe (offen).
- FAQ lokal: H1 wörtlich zum Slug (`Kann eine Anwendung vollständig lokal betrieben werden?`),
  Title `Lokale KI und Software ohne Cloud betreiben | Nigredo`.
- Voice-Agent ehrlich als Prototyp: `KI-Voice-Agent: Prototyp für IV-Stellen | Nigredo`.
- Kontakt mit Kaufbegriff «Offerte» und konkreter Antwortzeit.
- Referenzen Seite 2/3: Titles bleiben ohne Keywords (Kannibalisierung mit Seite 1).
- Themenzeile und Slogan im Textmodell sauber getrennt.
- Weggelassen: `slogan`, `knowsLanguage`, sichtbares «Aktualisiert am», `dateModified`/`lastmod`
  nur bei echter sichtbarer Inhaltsänderung (H1/H2/Text), nicht bei reinen Metadaten.
- Ausserhalb des Codes (Empfehlung, nicht umgesetzt): Google-Unternehmensprofil, einheitliche
  NAP-Angaben (local.ch, search.ch), Bewertungen, Search-Console-Ausgangslage vor dem Livegang
  sichern und nach 6 bis 8 Wochen vergleichen.

Technik:
- Themenzeile als `<span class="hero-topic">` in der H1, eigene Klasse in `stil-2026.css`, keine
  `reveal-line`, keine Verlaufsklasse; auf der Startseite ersetzt sie `.home-hero__intro` mit
  identischem Abstand (kein Layoutsprung).
- Zusammengeklebte Überschriften nur dort, wo `<br><span` ohne Leerraum steht (FAQ-Übersicht,
  6 Fallstudien-H1, 15 H2); Korrektur `<br> <span`, Darstellung identisch.
- Cookie-Banner/-Dialog: `h2`/`h3` zu `p` mit Klassen, Selektoren umstellen, `data-nosnippet`
  auf `section` bzw. innerem `div` des Dialogs.
- FAQ-Übersicht hat bereits `CollectionPage`; stattdessen doppelte FAQPage-Auszeichnung entfernen
  (Fragen sind auf den Einzelseiten ausgezeichnet), `mainEntity` auf die ItemList.
- `FaqArticlePage`: Datum als Props; `WebPage.name` überall aus dem Title.
- `contactPoint` nur mit `url` /kontakt/ (keine E-Mail sichtbar), keine erfundenen Angaben.
- Validator-Check: in H1/H2 kein `<br>` direkt gefolgt von `<span` oder Buchstaben; keine
  Überschriften im Cookie-Bereich. Verbotene Zeichen (ß, Gedankenstriche) beachten.
- `lastmod` und `dateModified` immer gemeinsam ändern; llms.txt/llms-full.txt nachführen.
