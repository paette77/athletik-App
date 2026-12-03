# AthletikApp

Web-App (PWA, iPhone-tauglich, offline) für Athletiktraining von Triathleten: Kraft, Stabilität, Sprungkraft, Beweglichkeit. Mehrere Athleten. Eigenständig, unabhängig von der TrainingsdatenApp.

Sprache in Gesprächen, UI und Doku: Deutsch.

## Stand: Prototyp (2026-11-26)
- Reines HTML/CSS/JS (ES-Module), keine Abhängigkeiten, kein Build. Start: `App starten.cmd` bzw. `node server.js` → `http://localhost:8790` (8787 belegt die TrainingsdatenApp).
- Daten nur im Browser (`localStorage`, Schlüssel `athletik.v1`); Export/Import als JSON.
- Mehrere Athleten auf einem Gerät umschaltbar. Echte Mehrbenutzer-Nutzung (Konten, Trainer-Sicht, Sync) braucht Stufe 2.

## GitHub & Online-Version
- Repository: https://github.com/paette77/athletik-App (öffentlich, Branch `main`). Git-E-Mail im Repo = GitHub-Noreply-Adresse, nie die private Adresse eintragen.
- GitHub Pages: https://paette77.github.io/athletik-App/ – wird bei jedem Push auf `main` automatisch aktualisiert. Deshalb alle Pfade relativ halten (kein führendes `/`).
- Arbeiten von unterwegs: Claude-Cloud-Sitzung auf eigenem Branch → Pull Request → Merge auf GitHub. Am PC danach `git pull`.
- Daten bleiben pro Gerät im Browser; nie Athletendaten oder Exporte (`athletik-*.json`) committen.

## Aufbau
- `js/data.js` – Übungsbibliothek (Muster, Kategorie, Ausrüstung, Stufe, Ausführung, Nutzen) und Athletik-Tests mit Richtwerten
- `js/plan.js` – Periodisierung nach Renndatum (Grundlage > 16 Wo., Maximalkraft 16–8, Erhalt 8–2, Taper < 2, Übergang bis 4 Wo. nach dem Rennen), Einheiten-Vorlagen A/B/C, Übungsauswahl nach Ausrüstung/Stufe, Dosierung
- `js/workout.js` – Workout-Begleiter (Sätze, Gewichte, Halte-/Pausen-Timer mit Ton, Übung tauschen, RPE)
- `js/app.js` – Ansichten Plan, Übungen, Fortschritt, Athleten (Hash-Routing)
- `js/store.js` – Datenhaltung; `js/charts.js` – SVG-Diagramme
- `js/anim.js` – Mini-Animations-Engine (Keyframes, 2-Gelenk-IK, Seiten-/Frontansicht). Figur = athletische Muskelfigur (Vorbild: Nutzer-Referenzbilder mit realistischen Athleten, Farben aber wie im App-Design): jedes Körperteil aus zwei Hälften (vorn/hinten) mit Breitenprofil (`PROF`), Umriss in eigener Ebene darunter, darüber Licht/Schatten-Streifen (`.hl`/`.shade`) und Muskelkonturen (`DETAIL`, Knochen-Koordinaten). Kopf mit Gesicht/Haaren (`HEAD_*`, `HAIR_*`), Hände (`ha`), Schuhe. Schulter ohne Umrissring unter dem Oberarm, Becken in der Seitenansicht ein zweites Mal ohne Umriss über dem nahen Bein (keine Kanten an Schulter und Gesäß). Arbeitende Muskeln orange (`--mus`), gedehnte blau (`--mus-st`), Legende unter der Animation (`legend: false` blendet sie aus). `dev/figur.html?ids=pushup:0&cols=2` zeigt einzelne Keyframes groß.
- Laufende Einheit wird bei jedem `render()` in `localStorage` `athletik.workout` gesichert (48 h gültig); im Plan erscheint dann „Unterbrochene Einheit – Fortsetzen/Verwerfen“ (`pendingWorkout`/`resumeWorkout`/`discardPending` in `workout.js`). Unterbrechungszeit zählt nicht zur Dauer.
- Steigerung im Workout: `progression()` in `workout.js` (doppelte Progression, Schritte `STEP_UP`, Basis `store.lastItemFor`), Begründung in `EVIDENZ.md`.
- Gewicht von Hand: im Plan und in der Quick Session Knopf „kg“ an jeder Übung mit Gewicht (`weightUi`/`bindWeight` in `app.js`), gespeichert in `athlete.weights[exId] = { kg, at }`. Gilt bis zum nächsten gespeicherten Training mit dieser Übung (`manualWeight`), Reihenfolge im Workout: eigenes Gewicht > Vorschlag > letztes Gewicht (`plannedWeight`). Zahlenfelder sind `type="text" inputmode="decimal"` mit `fmtNum`/`parseNum` (Komma), weil iOS mit deutscher Tastatur in `type="number"` „22,5“ verwirft; Schnellknöpfe ±5/±10 (Kurzhantel ±2/±4) unter dem Gewicht.
- Strava (ohne Server): `js/strava.js` erzeugt aus einem Log eine FIT-Datei (file_id, event, record je Minute, lap, session, activity; sport 10 / sub_sport 20 = Krafttraining) und einen Beschreibungstext (Übungen mit Sätzen/kg). Knopf „Für Strava exportieren“ auf dem Bildschirm „Gespeichert ✓“ nach dem Speichern (`mode: 'saved'`) und „Strava“ unter „Zuletzt trainiert“. Text in die Zwischenablage, Datei über Teilen bzw. Download, Hochladen macht der Athlet auf strava.com/upload (Strava-App importiert keine Dateien). Direktes Senden per Strava-API braucht OAuth mit Client-Secret → erst mit Server (Stufe 2).
- Datensicherung: Export über `exportData()` in `app.js` (am iPhone Teilen-Menü, sonst Download), `store.markExported`/`backupDue` (Erinnerung im Plan bei nie gesichert oder > 30 Tage alt mit neuen Daten, „Später“ = 7 Tage Ruhe), `navigator.storage.persist()` nach dem ersten gespeicherten Training.
- Workout-Pausen: Countdown in `--warn`, Pause-Knopf hält jeden laufenden Timer an (`togglePause`), nach der Pause startet eine Übung auf Zeit automatisch (`goTo(pos, true)`); Übungen mit Wiederholungen warten auf die Eingabe.
- `js/anims.js` – Keyframes für jede Übung (Winkel: 0 = unten, 90 = vorn, 180 = oben) und `MUSCLES` (Muskelgruppen je Übung, Namen in `MUSCLE_NAMES` in `anim.js`; Endung `1`/`2` = nur nahes/fernes Bein bzw. Arm; `stretch: true` = Dehnung; `backView: true` = Rücken statt Brust einfärben). Neue Übung in `data.js` braucht Einträge in `ANIMS` und `MUSCLES`. Requisiten: `box`, `wall`, `bar`, `mat`, `band`/`cable` (Linie zu einem Gelenk), `w` (Gewicht an einem Gelenk), `line: [p1, p2], sw` (Geräteteil wie Polster, Fußplatte, Schiene; Punkte fest oder `[Gelenk, dx, dy]`).
- `dev/animationen.html` – Prüfseite: alle Keyframes nebeneinander (`?from=0&n=8`, Häkchen „Animiert“)
- Schwachstellen: `WEAK_SPOTS` + Zuordnung `targets` in `data.js`; im Plan als kompakter, einklappbarer Kasten (Klasse `.fold`, zu = eine Zeile; Phase-Kasten genauso, Zustand in `localStorage` `athletik.ui.weakOpen`/`phaseOpen`); `weakSpots(athlete)` in `plan.js` = Profil-Auswahl + Tests unter Richtwert. Passende Übungen bekommen ★, werden bei der Auswahl bevorzugt, und jede Einheit (außer Taper) enthält mindestens eine davon.
- Ausrüstung je Einheit: `athlete.sessionSetup[i] = { equipment }` (i = 1./2./3. Einheit der Woche, `equipment: null` = Profil). Einstellbar im Plan unter „Ausrüstung ändern“. Wochentage wurden bewusst wieder entfernt (Nutzerwunsch). `eqSet()` in `plan.js`: Studio (`gym`) schließt Kurzhanteln, Stange und Band ein. Mit Studio bevorzugt `pick()` Geräte und Gewichte (Bonus gym 6, kh/stange 4), dafür gibt es Studio-Übungen wie Beinpresse, Kabelzug, Bankdrücken, Wadenmaschine. Getauschte Übungen, die die Ausrüstung der Einheit nicht hergibt, werden neu gewählt.
- Aufbau jeder Einheit (`buildSession`): Mobility zum Aufwärmen (Muster `mob_dyn`) → Aktivieren → Kraft & Stabilität (Vorlage aus `TEMPLATES`) → Dehnen zum Abschluss (`mob_stretch`). Anzahl je Phase in `MOBILITY`, Überschriften über `blockLabel(part, items)`, jedes Item hat `part` (warm/act/main/cool). Mobility-Übungen werden über alle passenden Übungen rotiert.
- P.A.R.R. (Nutzerwunsch, alle Plan-Einheiten, auch Studio, und Quick Session Studio; übrige Quick Sessions nicht): Prepare (warm) → Activate (`part: 'act'`, `act: true`, Plätze `a0`/`a1`, Anzahl `ACT_COUNT`, Dosis `actDose()`, Auswahl `pickActivation()`: erst wichtigste Schwachstelle, dann andere Körperregion) → Reinforce (main) → Recover (cool), Überschriften `BLOCKS_PARR`. Aktivierungsübungen = `ACTIVATION` in `data.js` (Region unten/oben). Kleine Hüft-/Schulterarbeit der Disziplin (`FOCUS_EXTRA` hip/shoulder) entfällt dann im Hauptteil.
- Evidenz: jede Übung hat `evidence = { g: 3|2|1, note, src }` (`EVIDENCE`, Quellen mit DOI in `SOURCES`, beides in `data.js`), sichtbar im Übungsdetail und im Workout. Ausführlich mit Begründung der Planlogik in `EVIDENZ.md` (Übungstabelle mit `node dev/evidenz-tabelle.mjs` aus den Daten erzeugen, bei neuen Übungen nachziehen). Neue Übung braucht einen `EVIDENCE`-Eintrag.
- Schlüsselübungen (`KEY_EX` in `plan.js`): Oberschenkelrückseite → Nordic Curl, Leiste → Copenhagen, Achilles → Wadenheben, Schulter → Außenrotation/Schulterblatt, Gleichgewicht → Einbeinstand. Erst sie gilt im Hauptteil als abgedeckt, sonst wird sie Zusatzübung. `maxReps` an einer Übung begrenzt Wiederholungen (und Sätze auf 3), z. B. Nordic Curl.
- Übungen tauschen: im Plan per ⇄ an jeder Übung und im Workout. Gespeichert in `athlete.swaps[phase:Einheit:Platz]` (Platz = Index in der Vorlage, `mw0`/`mc0` für Mobility, `a0`/`a1` für Aktivierung (Alternativen = andere Aktivierungsübungen), `w` für den Schwachstellen-Platz) und gilt für die folgenden Wochen. Auswahl über `slotAlternatives()`: gleiches Muster bzw. beim Schwachstellen-Platz gleiche Schwachstelle; ein gespeicherter Tausch wird ignoriert, wenn er nicht mehr zum Muster oder zur Ausrüstung passt.
- Quick Session (`#/plan/quick`, Karte im Plan): `buildQuick()` in `plan.js` stellt aus Art (`QUICK_TYPES`: Dehnen, Mobility, Kraft, Rumpf, Studio), Anlass (`QUICK_WHEN`: nach Laufen/Rad/Schwimmen, einfach so) und Dauer (`quickMinutes(type)`: 5–20 min, Studio 30–90 min) eine Kurzeinheit zusammen. Studio (`buildStudio`): voller P.A.R.R.-Aufbau mit Geräten, Dosierung der aktuellen Phase (`prescribe`), Hauptteil nach `STUDIO_ORDER` bis die Zeit voll ist, Schwachstellen-Schlüsselübungen werden eingeschoben; Sprünge nur bei „einfach so“. Bevorzugt Übungen der Disziplin und Schwachstellen, „Andere Übungen“ mischt über `seed` neu. Kraft/Rumpf: Muster aus `QUICK_PATTERNS`, Dosierung `quickDose()` (max. 2 Sätze, kurze Pausen), es kommt nur dazu, was in die Zeit passt. Tausch nur für diese Session (nicht in `athlete.swaps`). Letzte Auswahl in `athlete.quickPrefs`. Log mit `quick` und `title`, zählt nicht zu den Wocheneinheiten.
- App-Name „Triaholic Athletik“ (Titel, Manifest, Home-Bildschirm). Logo im Kopf: „TRI(A)HOLIC 365“ als Inline-SVG in `index.html` (Original: iCloud Triaholic/Designs Bekleidung/Logos/hintereinander/Logo_hintereinander.svg, viewBox auf den Schriftzug zugeschnitten), `fill="currentColor"`, Farbe `--text` über `.brand-logo`.
- Übungsvorschau: Übungsname im Plan und in der Quick Session ist ein Knopf (`.ex-name`), Antippen klappt darunter Animation, Ausführung, Nutzen, Ausrüstung, Evidenz und Link „In der Bibliothek“ auf (`previewPanel`/`bindPreview` in `app.js`, Zustand `openPrev`; nur ein Feld – Vorschau, Gewicht oder Tausch – ist gleichzeitig offen).
- Symbole: `icon.svg` (Browser) und PNGs `apple-touch-icon.png` (180, iOS ignoriert SVG), `icon-192.png`/`icon-512.png` (Manifest), quadratisch ohne runde Ecken (iOS rundet selbst).
- Einheiten bearbeiten/löschen: Fortschritt → „Deine Einheiten“ bzw. „Zuletzt trainiert“ im Plan → `#/fortschritt/einheit/<id>` (`renderLogEdit` in `app.js`, Arbeitskopie `logDraft`): Datum (Woche wird neu berechnet), Dauer, Anstrengung, Notiz, Sätze ändern/löschen, Export für Strava, Löschen mit Rückfrage. `store.updateLog`/`removeLog`.
- Startbildschirm ohne Athleten (`renderWelcome`) hat „Sicherung importieren“ (`importFile` in `app.js`, auch auf der Athleten-Seite genutzt). `store.importJson` übernimmt `exportedAt` als letzte Sicherung, damit direkt nach dem Wiederherstellen keine Sicherungs-Erinnerung kommt.
- `libOnly: true` an einer Übung (z. B. Jefferson Curl): steht in Bibliothek und Tauschen, `pick`/Quick Session wählen sie nicht von selbst (`plan.js`).
- Muskelkarte (`js/musclemap.js`): Figur vorn/hinten als SVG (linke Hälfte gezeichnet, rechte gespiegelt), trainierte Muskeln orange (Deckkraft nach Sätzen), gedehnte blau. Quelle `MUSCLES[exId].work` aus `anims.js` (Endung 1/2 zählt für beide Seiten). `muscleMapHtml(items, {compact})`: kompakt im Plan auf der erledigten Einheit (Link zur Einheit), voll mit Liste auf der Einheit-Seite und im Workout nach dem Speichern (`mode: 'saved'`).
- Testen im Browser-Fenster: Daten unter `localhost:8790` gehören dem Nutzer; Testdaten nur unter `http://127.0.0.1:8790` anlegen (eigener Speicher) und danach wieder entfernen.
- `sw.js` – neue JS-Dateien in `SHELL` eintragen und `CACHE`-Version erhöhen.

## Grundregeln
- Fachliche Inhalte als Vorschlag kennzeichnen, keine medizinische Beratung; bei Schmerz Übung abbrechen/tauschen.
- Übungen und Dosierung wissenschaftlich begründen (Nutzerwunsch): neue Übungen nur mit Quelle und ehrlicher Evidenzstufe.
- Richtwerte sind grobe Orientierung, als solche beschriften.
- Keine Secrets im Repo.

## Nächste Schritte (Ideen)
- Stufe 2: Server mit Konten (Athlet/Trainer), Sync zwischen Geräten – z. B. auf dem Raspberry Pi wie die TrainingsdatenApp.
- Fachliche Prüfung der Dosierung durch einen Coach-Agenten; Team-Agenten wie in den Nachbarprojekten erst nach Rückfrage anlegen.
- Optional: Strava direkt per API (mit Server, Stufe 2), Strava-Abgleich (harte Tage erkennen), eigene Übungen, Einheit auf Wochentage legen.

## Sitzungsstart und Übergabe
- Lies zu Beginn jeder Sitzung die HANDOVER.md und fasse den Stand in 3–5 Sätzen zusammen. Mache dann mit dem ersten Punkt unter "Nächste Schritte" weiter, sofern ich nichts anderes sage.
- Am Ende einer Sitzung aktualisiere ich die HANDOVER.md mit /handover.
- Nach /handover die HANDOVER.md (und eine dazugehörige Regeländerung in CLAUDE.md) automatisch ohne Rückfrage committen und auf `main` pushen (Nutzerwunsch). Alle anderen Pushes, besonders Änderungen an der App, weiterhin nur nach Rückfrage.

## DSGVO (Deutschland)
- Bei jeder Funktion, die Daten über eine API abruft (eigene oder fremde), die Vorgaben der DSGVO berücksichtigen: Datenminimierung, Zweckbindung, Einwilligung, Speicherdauer und Löschkonzept, Auftragsverarbeitung bei Drittanbietern, keine personenbezogenen Daten oder Secrets in Logs und im Code.
- Auf mögliche DSGVO-Probleme hinweisen, bevor sie eingebaut werden.
