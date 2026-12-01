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
- Workout-Pausen: Countdown in `--warn`, Pause-Knopf hält jeden laufenden Timer an (`togglePause`), nach der Pause startet eine Übung auf Zeit automatisch (`goTo(pos, true)`); Übungen mit Wiederholungen warten auf die Eingabe.
- `js/anims.js` – Keyframes für jede Übung (Winkel: 0 = unten, 90 = vorn, 180 = oben) und `MUSCLES` (Muskelgruppen je Übung, Namen in `MUSCLE_NAMES` in `anim.js`; Endung `1`/`2` = nur nahes/fernes Bein bzw. Arm; `stretch: true` = Dehnung; `backView: true` = Rücken statt Brust einfärben). Neue Übung in `data.js` braucht Einträge in `ANIMS` und `MUSCLES`. Requisiten: `box`, `wall`, `bar`, `mat`, `band`/`cable` (Linie zu einem Gelenk), `w` (Gewicht an einem Gelenk), `line: [p1, p2], sw` (Geräteteil wie Polster, Fußplatte, Schiene; Punkte fest oder `[Gelenk, dx, dy]`).
- `dev/animationen.html` – Prüfseite: alle Keyframes nebeneinander (`?from=0&n=8`, Häkchen „Animiert“)
- Schwachstellen: `WEAK_SPOTS` + Zuordnung `targets` in `data.js`; `weakSpots(athlete)` in `plan.js` = Profil-Auswahl + Tests unter Richtwert. Passende Übungen bekommen ★, werden bei der Auswahl bevorzugt, und jede Einheit (außer Taper) enthält mindestens eine davon.
- Ausrüstung je Einheit: `athlete.sessionSetup[i] = { equipment }` (i = 1./2./3. Einheit der Woche, `equipment: null` = Profil). Einstellbar im Plan unter „Ausrüstung ändern“. Wochentage wurden bewusst wieder entfernt (Nutzerwunsch). `eqSet()` in `plan.js`: Studio (`gym`) schließt Kurzhanteln, Stange und Band ein. Mit Studio bevorzugt `pick()` Geräte und Gewichte (Bonus gym 6, kh/stange 4), dafür gibt es Studio-Übungen wie Beinpresse, Kabelzug, Bankdrücken, Wadenmaschine. Getauschte Übungen, die die Ausrüstung der Einheit nicht hergibt, werden neu gewählt.
- Aufbau jeder Einheit (`buildSession`): Mobility zum Aufwärmen (Muster `mob_dyn`) → Kraft & Stabilität (Vorlage aus `TEMPLATES`) → Dehnen zum Abschluss (`mob_stretch`). Anzahl je Phase in `MOBILITY`, Überschriften in `BLOCKS`, jedes Item hat `part` (warm/main/cool). Mobility-Übungen werden über alle passenden Übungen rotiert.
- Übungen tauschen: im Plan per ⇄ an jeder Übung und im Workout. Gespeichert in `athlete.swaps[phase:Einheit:Platz]` (Platz = Index in der Vorlage, `mw0`/`mc0` für Mobility, `w` für den Schwachstellen-Platz) und gilt für die folgenden Wochen. Auswahl über `slotAlternatives()`: gleiches Muster bzw. beim Schwachstellen-Platz gleiche Schwachstelle; ein gespeicherter Tausch wird ignoriert, wenn er nicht mehr zum Muster oder zur Ausrüstung passt.
- Quick Session (`#/plan/quick`, Karte im Plan): `buildQuick()` in `plan.js` stellt aus Art (`QUICK_TYPES`: Dehnen, Mobility, Kraft, Rumpf), Anlass (`QUICK_WHEN`: nach Laufen/Rad/Schwimmen, einfach so) und Dauer (`QUICK_MINUTES`) eine Kurzeinheit zusammen. Bevorzugt Übungen der Disziplin und Schwachstellen, „Andere Übungen“ mischt über `seed` neu. Kraft/Rumpf: Muster aus `QUICK_PATTERNS`, Dosierung `quickDose()` (max. 2 Sätze, kurze Pausen), es kommt nur dazu, was in die Zeit passt. Tausch nur für diese Session (nicht in `athlete.swaps`). Letzte Auswahl in `athlete.quickPrefs`. Log mit `quick` und `title`, zählt nicht zu den Wocheneinheiten.
- `sw.js` – neue JS-Dateien in `SHELL` eintragen und `CACHE`-Version erhöhen.

## Grundregeln
- Fachliche Inhalte als Vorschlag kennzeichnen, keine medizinische Beratung; bei Schmerz Übung abbrechen/tauschen.
- Richtwerte sind grobe Orientierung, als solche beschriften.
- Keine Secrets im Repo.

## Nächste Schritte (Ideen)
- Stufe 2: Server mit Konten (Athlet/Trainer), Sync zwischen Geräten – z. B. auf dem Raspberry Pi wie die TrainingsdatenApp.
- Fachliche Prüfung der Dosierung durch einen Coach-Agenten; Team-Agenten wie in den Nachbarprojekten erst nach Rückfrage anlegen.
- Optional: Strava-Abgleich (harte Tage erkennen), eigene Übungen, Einheit auf Wochentage legen.
