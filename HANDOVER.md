# Handover – AthletikApp („Triaholic Athletik“)
Stand: 2026-12-03, 12:58

## Projekt in 3 Sätzen
PWA (iPhone-tauglich, offline) für Athletiktraining von Triathleten: Kraft, Stabilität, Sprungkraft, Beweglichkeit, mit periodisiertem Plan nach Renndatum, Workout-Begleiter und Fortschritt. Mehrere Athleten auf einem Gerät umschaltbar; Daten liegen nur im Browser (`localStorage`). Keine externe API und keine externen Ressourcen (keine Fonts/CDNs); auch keine Strava-Anbindung mehr.

## Tech-Stack & Struktur
- Reines HTML/CSS/JS (ES-Module), keine Abhängigkeiten, kein Build.
- Start: `App starten.cmd` bzw. `node server.js` → `http://localhost:8790` (8787 = TrainingsdatenApp). Der lokale Server läuft derzeit nicht.
- Tests: keine automatisierten. Prüfseiten `dev/animationen.html`, `dev/figur.html`; Evidenz-Tabelle mit `node dev/evidenz-tabelle.mjs`.
- `js/data.js` Übungen, Evidenz, Tests · `js/plan.js` Periodisierung, Einheiten, Quick Session · `js/workout.js` Workout-Begleiter · `js/app.js` Ansichten/Routing · `js/store.js` Datenhaltung · `js/anim.js`/`anims.js` Figur-Animationen und Muskeln · `js/musclemap.js` Muskelkarte · `sw.js` Service Worker (Cache `athletik-v21`) · `EVIDENZ.md` Quellen.
- Online: GitHub Pages aus Branch `main` (Adressen in CLAUDE.md); jeder Push auf `main` aktualisiert die Live-App.

## Zuletzt erledigt (alle live, v17–v21)
- Strava-FIT-Export auf Nutzerwunsch wieder entfernt (`c629ca5`): `js/strava.js` gelöscht, Knöpfe in `app.js` (Zuletzt trainiert, Einheit-Seite) und `workout.js` (nach dem Speichern) sowie Stile in `styles.css` raus, `sw.js` Cache v21, `CLAUDE.md` angepasst.
- `CLAUDE.md` (Abschnitte Sitzungsstart/Übergabe, DSGVO) und `HANDOVER.md` ins öffentliche Repo committet (`e7b78d5`); Einstiegs-Prompt ohne lokalen Pfad.
- Sicherung direkt im Startbildschirm importieren (`renderWelcome`, `importFile` in `app.js`); `store.importJson` übernimmt `exportedAt` als letzte Sicherung.
- Jefferson Curl (`data.js`, `anims.js`, `EVIDENZ.md`): `libOnly` (nur Bibliothek/Tauschen), langsame Animation (14 s), Hinweis „Wirbel für Wirbel mit rundem Rücken“ und dass die Animation den Rücken gerade zeigt.
- Muskelkarte für trainierte Einheiten (`js/musclemap.js`): im Plan, auf der Einheit-Seite, nach dem Speichern.
- Davor: Übungsvorschau im Plan, Einheiten bearbeiten/löschen, PNG-Symbole, Triaholic-Logo/Name, Gewicht von Hand.

## Aktueller Stand
- Funktioniert: Plan mit Phasen und P.A.R.R.-Aufbau, Quick Session (inkl. Studio), Workout mit Timern/Pause/Fortsetzen, Gewicht von Hand, Tauschen, Schwachstellen, Evidenz je Übung, Datensicherung mit Erinnerung und Import im Startbildschirm, Muskelkarte.
- Git: Arbeitsstand sauber, alles auf `main` gepusht; `CLAUDE.md` und `HANDOVER.md` liegen bewusst im öffentlichen Repo.
- Ungetestet: Strava-Entfernung am iPhone (im Desktop-Browser geprüft: Plan, Einheit-Seite, Speichern ohne Fehler; Service Worker ließ sich im Browser-Fenster der Claude-App nicht anmelden, `sw.js` wird aber korrekt ausgeliefert).
- Bekannte Fehler: keine dokumentiert.
- Grenze: Animation kann den Rücken nicht rund zeigen (Rumpf ist ein gerades Segment).

## Nächste Schritte
1. Fachliche Prüfung der Dosierung durch einen Coach-Agenten (Agent erst nach Rückfrage anlegen).
2. Ideen aus dem Review (nur auf Wunsch): Zeitbudget je Einheit, mehrere Rennen, Entlastungswochen, e1RM/Test-Erinnerung, keine Pause im Aufwärmen, Testskript in `dev/`, ggf. deckender Kopfbereich, falls das Logo am iPhone unscharf bleibt.
3. Stufe 2 planen: Server mit Konten (Athlet/Trainer) und Sync, z. B. Raspberry Pi; vorher DSGVO-Konzept. Strava ggf. erst dann per API.

## Wichtige Entscheidungen & Vorgaben
- Kein Build, keine Abhängigkeiten: läuft überall, einfach über GitHub Pages. Alle Pfade relativ (Pages-Unterordner).
- Neue JS-Dateien in `sw.js` (`SHELL`) eintragen und `CACHE`-Version erhöhen.
- Neue Übung: `data.js` (inkl. `EVIDENCE` mit Quelle, ehrliche Stufe), `ANIMS` und `MUSCLES` in `anims.js`, Zeile in `EVIDENZ.md`. `libOnly: true` hält sie aus der automatischen Auswahl.
- Zahleneingaben `type="text" inputmode="decimal"` (iOS verwirft „22,5“ in `type="number"`).
- Fachliches als Vorschlag kennzeichnen, keine medizinische Beratung; Forschung mit „laut PubMed“ und DOI-Links.
- Farbdesign bleibt wie es ist.
- `HANDOVER.md` ist öffentlich: keine Pfade mit Benutzernamen, keine personenbezogenen Daten.
- Nach jedem /handover `HANDOVER.md` automatisch ohne Rückfrage committen und pushen (Nutzerwunsch).
- Alle anderen Pushes nur nach Rückfrage (aktualisiert die Live-App); Commit-Text per Datei, endet mit Co-Authored-By-Zeile; Git-E-Mail = GitHub-Noreply-Adresse.
- Testen: Testdaten nur unter `http://127.0.0.1:8790` über die App-Oberfläche anlegen und danach löschen; `localhost:8790` gehört dem Nutzer. Vor dem Testen Service Worker abmelden und Caches leeren, sonst laufen alte Dateien.
- Strava: FIT-Export wurde bewusst wieder entfernt (Nutzerwunsch); nicht ohne Rückfrage wieder einbauen. Nie in den Strava-Account des Nutzers hochladen.
- DSGVO:
  - Datenspeicherung: nur lokal im Browser (`athletik.v1`; laufende Einheit `athletik.workout`, 48 h). Trainings- und ggf. Gesundheitsangaben (Schmerz, Schwachstellen) sind sensibel; nie Athletendaten oder Exporte (`athletik-*.json`, per `.gitignore` ausgeschlossen) committen.
  - Einwilligung: bisher keine Abfrage, da keine Übertragung. Information der Athleten bei mehreren Athleten auf einem Gerät: offen.
  - Löschkonzept: Athlet und Einheiten in der App löschbar; Browserdaten löschen entfernt alles; Exportdateien liegen beim Nutzer.
  - Auftragsverarbeitung: Hosting über GitHub Pages (Zugriffs-/IP-Daten bei GitHub, USA), Bewertung offen. Strava: keine Anbindung.
  - Stufe 2 (Server, Konten, Strava-API) braucht vorher: Rechtsgrundlage/Einwilligung, Speicherdauer, Löschfunktion, AV-Verträge, keine Daten/Tokens in Logs.

## Offene Fragen
- Soll der Jefferson Curl auch automatisch im Plan (Aufwärmen) auftauchen?
- Wo laufen Stufe 2 und Konten (Pi wie TrainingsdatenApp?), wer sind die Nutzer (Trainer + Athleten)?
- DSGVO-Bewertung von GitHub Pages als Hosting und Information der Athleten.

## Einstiegs-Prompt für den neuen Thread
```
Wir arbeiten an der AthletikApp (Projektordner AthletikApp). Lies CLAUDE.md und HANDOVER.md, fasse den Stand in 3–5 Sätzen zusammen und mach mit Punkt 1 unter "Nächste Schritte" weiter. Achte auf die DSGVO-Vorgaben aus CLAUDE.md und frag vor jedem Push nach.
```
