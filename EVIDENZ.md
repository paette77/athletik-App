# Evidenz der Übungen und Einheiten

Stand: 2026-12-01. Recherche in PubMed (Metaanalysen, Reviews, RCTs). Fachliche Einordnung als Vorschlag, keine medizinische Beratung.

## Evidenzstufen

- ●●● **stark** – genau diese Übung bzw. Trainingsform wurde in Metaanalysen oder RCTs mit Verletzungs- oder Leistungsendpunkt geprüft.
- ●●○ **moderat** – die Übungsart ist belegt (z. B. Krafttraining senkt Verletzungen), die Übung ist ein typischer Vertreter.
- ●○○ **begrenzt** – nur Muskelaktivität (EMG), Kurzzeiteffekte oder Expertenkonsens.

In der App steht die Stufe mit Quellen (DOI-Link) im Übungsdetail unter „Evidenz“ und im Workout unter „Ausführung anzeigen“. Daten: `EVIDENCE` und `SOURCES` in `js/data.js`.

## Was die Planlogik daraus ableitet

- **Schwer und wenig statt leicht und viel:** Schweres Krafttraining (3–4 × 4–8, Maximalkraft-Phase) verbessert Laufökonomie und Radleistung ohne Gewichtszunahme [1][4][6]. Zum Erhalt reicht eine Einheit pro Woche [5]. Das entspricht den Phasen Grundlage → Maximalkraft → Erhalt → Taper.
- **Sprungkraft ergänzt Kraft:** Plyometrie verbessert die Laufökonomie, am besten kombiniert mit Krafttraining [2][3].
- **Verletzungsprävention:** Krafttraining senkt Sportverletzungen auf unter ein Drittel, Gleichgewichtstraining etwa um die Hälfte, Dehnen hat keinen Schutzeffekt [7]. Dehnen bleibt deshalb nur im Abschluss (Beweglichkeit, Wohlbefinden), unter 60 s pro Muskel [14].
- **Schlüsselübungen je Schwachstelle** (`KEY_EX` in `plan.js`): Für einige Schwachstellen gibt es eine klar belegte Übung. Erst sie gilt im Hauptteil als „abgedeckt“, sonst kommt sie als Zusatzübung dazu:
  - Oberschenkelrückseite → Nordic Hamstring Curl (halbiert Zerrungen) [8]
  - Leiste → Copenhagen Plank (rund 40 % weniger Leistenprobleme) [9]
  - Achillessehne → schweres, langsames Wadenheben [17]
  - Schulter → Außenrotation und Schulterblattmuskeln [12][13]
  - Gleichgewicht → Einbeinstand mit Fußgewölbe und einbeinige Übungen [10][19]
- **Knie:** Hüft- plus Kniekräftigung wirkt bei Kniescheibenschmerz besser als Knie allein [11]. Darum zählen seitliches Beinheben und Clamshell auch für die Schwachstelle Knie.
- **Schwimmen:** Zugkraft an Land hängt mit Schwimmtempo zusammen, die Übertragung ist aber moderat [20]. Wichtiger ist die Schulterprävention: Außenrotation, Schulterblattmuskeln, Brustdehnung [13].
- **Steigern (doppelte Progression):** Der Workout-Begleiter schlägt das Gewicht aus der letzten Einheit mit dieser Übung vor. Wurden alle Sätze mit der Ziel-Wiederholungszahl geschafft und lag die Anstrengung bei höchstens 8 von 10 (etwa 2 Wiederholungen in Reserve), steigt das Gewicht um einen Schritt (Studio/Stange 2,5 kg, Kurzhanteln 2 kg). Alles geschafft, aber anstrengend → Gewicht halten. Deutlich verfehlt (3 oder mehr Wiederholungen zu wenig) → einen Schritt leichter. Das ACSM empfiehlt 2–10 % mehr Last, sobald 1–2 Wiederholungen über dem Ziel möglich sind [23]; die Anstrengungsskala nach Wiederholungen in Reserve ist ein praktikables Maß zur Steuerung [24]. Ohne Gewicht: Hinweis auf langsamere Ausführung oder schwerere Variante.
- **Rumpf:** Übungstherapie hilft bei Rückenschmerz [21]. Ein direkter Leistungseffekt von Rumpftraining im Ausdauersport ist kaum belegt, deshalb steht Rumpf als Baustein und nicht als Schwerpunkt im Plan.

## P.A.R.R. – Aufbau jeder Einheit

Jede Plan-Einheit (mit und ohne Studio) ist nach **Prepare – Activate – Reinforce – Recover** aufgebaut. Im Studio wird mit Band oder Körpergewicht aktiviert, gekräftigt mit Langhantel und Geräten. Die Quick Session „Studio“ (30–90 min) folgt demselben Aufbau; die kurzen Quick Sessions (5–20 min) bleiben ohne eigenen Aktivierungsteil.

| Teil | Inhalt | Begründung |
|---|---|---|
| Prepare · Vorbereiten | 2–3 dynamische Mobility-Übungen (`mob_dyn`), Schwachstellen und schwächste Disziplin zuerst | Dynamisches Aufwärmen verbessert die Leistung leicht [14][16]. Strukturierte Aufwärmprogramme senken Verletzungen [15]. |
| Activate · Aktivieren | 2 leichte Übungen (Taper 1), je 1 Runde × 15 Wdh. bzw. 30 s, 15 s Pause. Die erste ist für die wichtigste Schwachstelle (rotiert je Einheit), die zweite aus der anderen Körperregion (unten: Gesäß/Fuß, oben: Schulterblatt/Rumpf). Ohne Schwachstelle zählt die schwächste Disziplin. | Wie Teil 2 von FIFA 11+: neuromuskuläre Übungen im Aufwärmen [15][19]. Gesäßübungen nach EMG-Daten [18]. Ehrlich gesagt: Für „Aktivierung“ als eigenen Effekt ist die Evidenz begrenzt, belegt ist das Gesamtpaket. |
| Reinforce · Kräftigen | Vorlage der Phase plus Zusatzübung für eine Schwachstelle ohne Schlüsselübung im Hauptteil. Kleine Hüft-/Schulterarbeit der Disziplin steckt schon in „Aktivieren“. | Schweres Krafttraining und gezielte Prävention, siehe oben. |
| Recover · Regenerieren | 1–3 statische Dehnungen, unter 60 s | Mehr Beweglichkeit, kein Verletzungsschutz [7][14]. |

Aktivierungsübungen: Clamshell, Seitliches Beinheben, Monster Walk, Glute Bridge, Einbeinstand mit Fußgewölbe (unten); Y-T-W, Band Pull-Apart, Außenrotation, Dead Bug, Bird Dog (oben). In der Tabelle mit (A) markiert.

## Grenzen

- Die meisten Studien stammen von Läufern oder Radfahrern, nur wenige von Triathleten [22]. Die Übertragung auf alle drei Disziplinen ist plausibel, aber nicht einzeln geprüft.
- Viele Einzelübungen (Pallof Press, Suitcase Carry, Hollow Hold, die meisten Mobility-Übungen) haben keine eigenen Studien. Sie bleiben als Abwechslung im Plan, sind aber als „begrenzt“ markiert.
- Druckübungen (Liegestütz, Bankdrücken) sind für Schwimmen wenig spezifisch und dienen dem Ausgleich.
- Die Steigerung nutzt die Anstrengung der ganzen Einheit, nicht jedes einzelnen Satzes [24]. Bei leichten Gewichten ist der kleinste Schritt (2–2,5 kg) mehr als die empfohlenen 10 % [23] – dann lieber erst die Wiederholungen steigern.

## Übungen

| Übung | Muster | Evidenz | Einordnung | Quellen |
|---|---|---|---|---|
| Kniebeuge | Kniebeuge | ●●○ moderat | Beinkraft verbessert die Laufökonomie; ohne Zusatzgewicht eher Kraftausdauer – der größte Effekt kommt von schweren Lasten. | [1] [3] |
| Goblet Squat | Kniebeuge | ●●○ moderat | Beinkrafttraining verbessert Laufökonomie und senkt Überlastungsverletzungen; schwer genug nur mit passendem Gewicht. | [1] [7] |
| Kniebeuge mit Langhantel | Kniebeuge | ●●● stark | Schwere Kniebeugen (3–4 × 4–8) verbessern Laufökonomie und Radleistung ohne nennenswerten Muskelzuwachs. | [4] [6] [1] |
| Beinpresse | Kniebeuge | ●●● stark | Teil der schweren Programme, mit denen Radfahrer in Studien Leistung und Effizienz steigerten. | [4] [5] |
| Glute Bridge (A) | Hüftstreckung | ●●○ moderat | Krafttraining senkt Verletzungen, Übungstherapie hilft bei Rückenschmerz; für Trainierte als Kraftreiz eher leicht – gut zum Aktivieren. | [7] [21] |
| Rumänisches Kreuzheben | Hüftstreckung | ●●○ moderat | Schwere Hüftstreckung gehört zu den Programmen, die Laufökonomie verbessern und Verletzungen senken. | [1] [7] |
| Hip Thrust mit Gewicht | Hüftstreckung | ●●○ moderat | Schwere Gesäßarbeit für Abdruck und Tritt; als Übungsart belegt, Einzelstudien zur Ausdauerleistung fehlen. | [1] [7] |
| Kreuzheben (Trap Bar) | Hüftstreckung | ●●○ moderat | Schweres Mehrgelenktraining verbessert Laufökonomie und Kraft am Rad. | [4] [6] |
| Rumänisches Kreuzheben mit Langhantel | Hüftstreckung | ●●○ moderat | Schwere Hüftstreckung gehört zu den Programmen, die Laufökonomie verbessern und Verletzungen senken. | [1] [7] |
| Hip Thrust mit Langhantel | Hüftstreckung | ●●○ moderat | Schwere Gesäßarbeit für Abdruck und Tritt; als Übungsart belegt. | [1] [7] |
| Nordic Hamstring Curl | Hüftstreckung | ●●● stark | Programme mit Nordic Hamstring Curls halbieren Zerrungen der Oberschenkelrückseite – schon wenige Wiederholungen pro Woche reichen. | [8] |
| Split Squat | Einbeinig | ●●○ moderat | Bein- und Hüftkräftigung senkt Verletzungen und hilft bei Kniescheibenschmerz. | [7] [11] |
| Step-up auf Bank | Einbeinig | ●●○ moderat | Bein- und Hüftkräftigung senkt Verletzungen und hilft bei Kniescheibenschmerz. | [7] [11] |
| Bulgarische Kniebeuge | Einbeinig | ●●○ moderat | Einbeinige Kraft unter Last; Bein- und Hüftkräftigung ist bei Knieproblemen wirksam. | [7] [11] |
| Split Squat mit Kurzhanteln | Einbeinig | ●●○ moderat | Bein- und Hüftkräftigung senkt Verletzungen und hilft bei Kniescheibenschmerz. | [7] [11] |
| Einbeiniges Kreuzheben | Einbeinig | ●●○ moderat | Verbindet Kraft der Beinrückseite mit Gleichgewicht – beides senkt Verletzungen. | [7] [19] |
| Einbeinige Kniebeuge auf Box | Einbeinig | ●●○ moderat | Einbeinige Kraft und Kniekontrolle; Hüft- plus Kniekräftigung ist bei Knieproblemen wirksam. | [11] [19] |
| Einbeiniges Wadenheben | Wade/Achillessehne | ●●○ moderat | Wadenkraft schützt die Achillessehne; langsame, schwere Ausführung wirkt bei Sehnenbeschwerden. | [17] [7] |
| Wadenheben mit gebeugtem Knie | Wade/Achillessehne | ●●○ moderat | Der Schollenmuskel trägt beim Laufen die größte Last; gebeugtes Wadenheben war Teil des wirksamen Sehnenprogramms. | [17] |
| Wadenheben mit Kurzhantel | Wade/Achillessehne | ●●○ moderat | Schweres, langsames Wadenheben macht die Achillessehne belastbarer. | [17] [4] |
| Wadenheben an der Maschine | Wade/Achillessehne | ●●○ moderat | Schweres, langsames Wadenheben an Geräten war das Studienprogramm bei Achillessehnenbeschwerden. | [17] |
| Einbeinstand mit Fußgewölbe (A) | Fuß & Gleichgewicht | ●●● stark | Fußmuskeltraining senkte Laufverletzungen im RCT, Gleichgewichtstraining senkt Umknicken deutlich. | [10] [19] |
| Clamshell mit Band (A) | Hüftstabilität | ●●○ moderat | Teil wirksamer Hüftprogramme bei Knieschmerz; mittlere Gesäßaktivität – ideal zum Aktivieren. | [11] [18] |
| Monster Walk (A) | Hüftstabilität | ●●○ moderat | Hohe Aktivität des mittleren Gesäßmuskels; Hüftkräftigung hilft bei Knieschmerz. | [18] [11] |
| Seitliches Beinheben (A) | Hüftstabilität | ●●○ moderat | Höchste Aktivität des mittleren Gesäßmuskels im EMG-Vergleich; Hüftkräftigung hilft bei Knieschmerz. | [18] [11] |
| Copenhagen Plank | Hüftstabilität | ●●● stark | Das Copenhagen-Programm senkte Leistenprobleme im RCT um rund 40 %. | [9] |
| Seitliches Beinheben am Kabelzug | Hüftstabilität | ●●○ moderat | Seitliches Beinheben aktiviert den mittleren Gesäßmuskel am stärksten; am Kabel gut steigerbar. | [18] [11] |
| Schwimmzug mit Band | Zug | ●●○ moderat | Schwimmnahes Zugtraining; an Land trainierte Zugkraft hängt mit Schwimmtempo zusammen, die Übertragung ist moderat. | [20] |
| Rudern unter dem Tisch | Zug | ●●○ moderat | Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken. | [13] [20] |
| Einarmiges Kurzhantelrudern | Zug | ●●○ moderat | Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken. | [13] [20] |
| Klimmzug | Zug | ●●○ moderat | Zugkraft hängt mit Schwimmleistung zusammen; die Übertragung von Landtraining ist moderat. | [20] |
| Latzug am Gerät | Zug | ●●○ moderat | Zugkraft hängt mit Schwimmleistung zusammen; die Übertragung von Landtraining ist moderat. | [20] |
| Rudern mit Band | Zug | ●●○ moderat | Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken. | [13] |
| Rudern am Kabelzug (sitzend) | Zug | ●●○ moderat | Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken. | [13] [20] |
| Liegestütz | Druck | ●○○ begrenzt | Für Schwimmen wenig spezifisch; dient dem Gleichgewicht der Schultermuskeln und der Schulterblattkontrolle. | [20] [7] |
| Kurzhantel-Bankdrücken | Druck | ●○○ begrenzt | Für Schwimmen wenig spezifisch; Ausgleich zu den Zugübungen. | [20] |
| Bankdrücken mit Langhantel | Druck | ●○○ begrenzt | Für Schwimmen wenig spezifisch; Ausgleich zu den Zugübungen. | [20] |
| Brustpresse an der Maschine | Druck | ●○○ begrenzt | Für Schwimmen wenig spezifisch; Ausgleich zu den Zugübungen. | [20] |
| Außenrotation mit Band (A) | Schulter | ●●● stark | Außenrotation ist Kern der Programme, die Schulterprobleme bei Überkopfsportlern und Schwimmern senken. | [12] [13] |
| Band Pull-Apart (A) | Schulter | ●●○ moderat | Kräftigt die Schulterblattmuskeln – Teil wirksamer Schulterprävention bei Schwimmern. | [13] |
| Y-T-W in Bauchlage (A) | Schulter | ●●○ moderat | Schulterblattkontrolle und Außenrotation – Bausteine wirksamer Schulterprävention. | [12] [13] |
| Face Pull am Kabelzug | Schulter | ●●○ moderat | Außenrotation plus Schulterblattmuskeln – Bausteine wirksamer Schulterprävention. | [12] [13] |
| Unterarmstütz | Rumpf vorn | ●●○ moderat | Übungstherapie mit Rumpfarbeit hilft bei Rückenschmerz; ein direkter Leistungseffekt im Ausdauersport ist kaum belegt. | [21] |
| Dead Bug (A) | Rumpf vorn | ●●○ moderat | Klassische Übung der Rückentherapie; trainiert die Rumpfspannung bei bewegten Armen und Beinen. | [21] |
| Hollow Hold | Rumpf vorn | ●○○ begrenzt | Rumpfspannung für die Wasserlage; eigene Studien fehlen. | [21] |
| Bauchroller (Ab Wheel) | Rumpf vorn | ●○○ begrenzt | Sehr hohe Bauchmuskelaktivität; Studien zum Ausdauersport fehlen. | [21] |
| Seitstütz | Rumpf seitlich | ●●○ moderat | Rumpf- und seitliche Hüftmuskulatur; Teil vieler wirksamer Rücken- und Präventionsprogramme. | [21] [15] |
| Suitcase Carry | Rumpf seitlich | ●○○ begrenzt | Seitliche Rumpfstabilität unter Last; eigene Studien fehlen. | [21] |
| Bird Dog (A) | Rumpf Rotation | ●●○ moderat | Klassische Übung der Rückentherapie mit wenig Wirbelsäulenbelastung. | [21] |
| Pallof Press | Rumpf Rotation | ●○○ begrenzt | Rotationsstabilität; eigene Studien fehlen. | [21] |
| Kniebeuge mit Strecksprung | Sprungkraft | ●●○ moderat | Sprungtraining verbessert die Laufökonomie, besonders kombiniert mit schwerem Krafttraining. | [2] [3] |
| Pogo-Sprünge | Sprungkraft | ●●○ moderat | Sprungtraining verbessert Laufökonomie und Steifigkeit von Sehne und Wade. | [2] [3] |
| A-Skips | Sprungkraft | ●○○ begrenzt | Lauf-ABC für Technik und Koordination; kaum eigene Studien. | [3] |
| Ausfallschritt-Sprünge | Sprungkraft | ●●○ moderat | Sprungtraining verbessert Laufökonomie, besonders zusammen mit Krafttraining. | [2] [3] |
| Einbeinige Hüpfer | Sprungkraft | ●●○ moderat | Einbeiniges Sprung- und Landetraining verbessert Laufökonomie und Kniekontrolle. | [2] [19] |
| Open Book (Brustwirbelsäule) | Mobility zum Aufwärmen | ●○○ begrenzt | Dynamische Mobility für die Brustwirbelsäule; kurzfristig mehr Beweglichkeit, eigene Studien fehlen. | [14] |
| Sprunggelenk an der Wand | Mobility zum Aufwärmen | ●○○ begrenzt | Kurzfristig mehr Beweglichkeit im Sprunggelenk; eigene Studien fehlen. | [14] |
| World's Greatest Stretch | Mobility zum Aufwärmen | ●●○ moderat | Dynamisches Aufwärmen verbessert die Leistung leicht; strukturierte Aufwärmprogramme senken Verletzungen. | [14] [15] |
| Schulterkreisen mit Band | Mobility zum Aufwärmen | ●○○ begrenzt | Dynamische Schulter-Mobility zum Aufwärmen; eigene Studien fehlen. | [16] |
| Katze-Kuh | Mobility zum Aufwärmen | ●○○ begrenzt | Sanfte Wirbelsäulen-Mobility; Teil vieler Rückenprogramme. | [21] |
| Beinpendel | Mobility zum Aufwärmen | ●●○ moderat | Dynamisches Dehnen im Aufwärmen verbessert die Leistung leicht. | [14] [16] |
| Tiefe Hocke | Mobility zum Aufwärmen | ●○○ begrenzt | Beweglichkeit in Hüfte und Sprunggelenk; eigene Studien fehlen. | [14] |
| Jefferson Curl (nur Bibliothek/Tauschen) | Mobility zum Aufwärmen | ●○○ begrenzt | Im EMG mehr Aktivität von Rückenstrecker und Beinbeuger als beim Rumänischen Kreuzheben mit gleichem Gewicht. Krafttraining über die volle Bewegung macht ähnlich beweglich wie Dehnen. Studien zu Verletzungen oder Ausdauerleistung fehlen. | [25] [26] |
| Hüftbeuger-Dehnung kniend | Dehnen zum Abschluss | ●○○ begrenzt | Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen. | [14] [7] |
| Taube (Gesäßdehnung) | Dehnen zum Abschluss | ●○○ begrenzt | Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen. | [14] [7] |
| Beinrückseite dehnen im Stand | Dehnen zum Abschluss | ●○○ begrenzt | Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Zerrungen – dafür Nordic Curls. | [14] [7] |
| Wadendehnung an der Wand | Dehnen zum Abschluss | ●○○ begrenzt | Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen. | [14] [7] |
| Kindhaltung (Rücken & Latissimus) | Dehnen zum Abschluss | ●○○ begrenzt | Entspannung und Beweglichkeit für Rücken und Latissimus; eigene Studien fehlen. | [14] |
| Oberschenkel vorn dehnen im Stand | Dehnen zum Abschluss | ●○○ begrenzt | Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen. | [14] [7] |
| Brustdehnung an der Wand | Dehnen zum Abschluss | ●●○ moderat | Brustdehnung war Teil des Programms, das Schulterschmerz bei Schwimmern senkte. | [13] [14] |
| Seitdehnung im Stand (Latissimus) | Dehnen zum Abschluss | ●○○ begrenzt | Beweglichkeit für Latissimus und Überkopfposition; eigene Studien fehlen. | [14] |

## Quellen

1. Llanos-Lagos et al. 2024, Sports Med – Krafttraining und Laufökonomie (Metaanalyse). https://doi.org/10.1007/s40279-023-01978-y
2. Llanos-Lagos et al. 2024, Sports Med – Krafttrainingsmethoden und Laufleistung (Metaanalyse). https://doi.org/10.1007/s40279-024-02018-z
3. Blagrove et al. 2018, Sports Med – Krafttraining und Leistungsfaktoren im Laufen (Review). https://doi.org/10.1007/s40279-017-0835-7
4. Rønnestad & Mujika 2014, Scand J Med Sci Sports – Krafttraining für Lauf und Rad (Review). https://doi.org/10.1111/sms.12104
5. Rønnestad et al. 2010, Eur J Appl Physiol – Krafterhalt mit 1 Einheit/Woche in der Saison. https://doi.org/10.1007/s00421-010-1622-4
6. Balsalobre-Fernández et al. 2016, J Strength Cond Res – Krafttraining und Laufökonomie (Metaanalyse). https://doi.org/10.1519/JSC.0000000000001316
7. Lauersen et al. 2014, Br J Sports Med – Verletzungsprävention: Kraft, Propriozeption, Dehnen (Metaanalyse). https://doi.org/10.1136/bjsports-2013-092538
8. van Dyk et al. 2019, Br J Sports Med – Nordic Hamstring halbiert Zerrungen (Metaanalyse). https://doi.org/10.1136/bjsports-2018-100045
9. Harøy et al. 2019, Br J Sports Med – Copenhagen-Programm gegen Leistenprobleme (RCT). https://doi.org/10.1136/bjsports-2017-098937
10. Taddei et al. 2020, Am J Sports Med – Fußkräftigung senkt Laufverletzungen (RCT). https://doi.org/10.1177/0363546520969205
11. van der Heijden et al. 2015, Cochrane – Training bei Kniescheibenschmerz. https://doi.org/10.1002/14651858.CD010387.pub2
12. Andersson et al. 2017, Br J Sports Med – Schulter-Präventionsprogramm (RCT). https://doi.org/10.1136/bjsports-2016-096226
13. Yoma et al. 2022, J Sport Rehabil – Schulterprävention bei Schwimmern. https://doi.org/10.1123/jsr.2021-0403
14. Behm et al. 2016, Appl Physiol Nutr Metab – Dehnen: Beweglichkeit, Leistung, Verletzungen (Review). https://doi.org/10.1139/apnm-2015-0235
15. Thorborg et al. 2017, Br J Sports Med – Aufwärmprogramm FIFA 11+ senkt Verletzungen (Metaanalyse). https://doi.org/10.1136/bjsports-2016-097066
16. McGowan et al. 2015, Sports Med – Aufwärmstrategien (Review). https://doi.org/10.1007/s40279-015-0376-x
17. Beyer et al. 2015, Am J Sports Med – Schweres langsames Wadentraining bei Achillessehnenbeschwerden (RCT). https://doi.org/10.1177/0363546515584760
18. Distefano et al. 2009, J Orthop Sports Phys Ther – Gesäßaktivität verschiedener Übungen (EMG). https://doi.org/10.2519/jospt.2009.2796
19. Hübscher et al. 2010, Med Sci Sports Exerc – Gleichgewichts- und neuromuskuläres Training (Review). https://doi.org/10.1249/MSS.0b013e3181b88d37
20. Crowley et al. 2017, Sports Med – Krafttraining und Schwimmleistung (Review). https://doi.org/10.1007/s40279-017-0730-2
21. Hayden et al. 2021, Cochrane – Übungstherapie bei chronischem Rückenschmerz. https://doi.org/10.1002/14651858.CD009790.pub2
22. Etxebarria et al. 2019, Sports – Training und Belastbarkeit im Triathlon (Review). https://doi.org/10.3390/sports7050101
23. American College of Sports Medicine 2009, Med Sci Sports Exerc – Progression im Krafttraining (Position Stand). https://doi.org/10.1249/MSS.0b013e3181915670
24. Zourdos et al. 2016, J Strength Cond Res – RPE-Skala nach Wiederholungen in Reserve. https://doi.org/10.1519/JSC.0000000000001049
25. Yona et al. 2026, Int J Sports Phys Ther – Jefferson Curl vs. Rumänisches Kreuzheben (EMG). https://doi.org/10.26603/001c.172559
26. Alizadeh et al. 2023, Sports Med – Krafttraining verbessert die Beweglichkeit (Metaanalyse). https://doi.org/10.1007/s40279-022-01804-x
