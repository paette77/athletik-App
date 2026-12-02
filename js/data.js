// Übungsbibliothek und Athletik-Tests.
// eq: benötigte Ausrüstung (koerper | band | kh = Kurzhanteln | stange = Klimmzugstange | gym = Studio/Langhantel)
// pattern: Bewegungsmuster, nach dem der Plan Übungen auswählt
// cat: kraft | rumpf | stabi | plyo | mobility
// type: reps | time      perSide: Angabe gilt pro Seite
// focus: schwimmen | rad | lauf (wofür die Übung besonders nützt)

export const EQUIPMENT = {
  koerper: 'Körpergewicht',
  band: 'Widerstandsband',
  kh: 'Kurzhanteln / Kettlebell',
  stange: 'Klimmzugstange',
  gym: 'Studio (Langhantel, Geräte)',
};

export const CATEGORIES = {
  kraft: 'Kraft',
  rumpf: 'Rumpf',
  stabi: 'Stabilität',
  plyo: 'Sprungkraft',
  mobility: 'Mobility',
};

export const DISCIPLINES = { schwimmen: 'Schwimmen', rad: 'Rad', lauf: 'Laufen' };

export const LEVELS = { 1: 'Einsteiger', 2: 'Fortgeschritten', 3: 'Erfahren' };

export const EXERCISES = [
  // ---------- Kniebeuge-Muster ----------
  { id: 'squat_bw', name: 'Kniebeuge', pattern: 'squat', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Füße hüftbreit, Gewicht auf ganzem Fuß. Hüfte nach hinten-unten, Knie zeigen über die Zehen, Rücken neutral. Bis Oberschenkel waagerecht, kraftvoll hoch.',
    why: 'Grundlage für Tritt- und Abdruckkraft; trainiert Oberschenkel und Gesäß gemeinsam.' },
  { id: 'goblet', name: 'Goblet Squat', pattern: 'squat', cat: 'kraft', eq: 'kh', level: 1, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Kurzhantel oder Kettlebell vor der Brust. Aufrechter Oberkörper, Ellbogen zwischen die Knie absenken, über die ganze Sohle hochdrücken.',
    why: 'Belastete Kniebeuge mit einfacher Technik – gut, um schwerer zu werden.' },
  { id: 'back_squat', name: 'Kniebeuge mit Langhantel', pattern: 'squat', cat: 'kraft', eq: 'gym', level: 2, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Stange auf dem oberen Rücken, Rumpf fest. Kontrolliert bis parallel, explosiv hoch. Nur mit sauberer Technik schwer gehen.',
    why: 'Maximalkraft für Beine und Hüfte; verbessert nachweislich die Laufökonomie.' },
  { id: 'leg_press', name: 'Beinpresse', pattern: 'squat', cat: 'kraft', eq: 'gym', level: 1, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Rücken und Becken liegen fest am Polster, Füße hüftbreit mittig auf der Platte. Knie kontrolliert Richtung Brust beugen, bis etwa 90°, dann über die ganze Sohle wegdrücken. Knie oben nicht ganz durchstrecken.',
    why: 'Schwere Beinkraft ohne Balance- und Rückenlast – ideal, um im Studio sicher Gewicht zu steigern.' },
  { id: 'jump_squat', name: 'Kniebeuge mit Strecksprung', pattern: 'plyo', cat: 'plyo', eq: 'koerper', level: 2, type: 'reps', focus: ['lauf', 'rad'],
    cue: 'Viertel- bis halbe Kniebeuge, explosiv nach oben springen, weich und leise landen, kurz stabilisieren.',
    why: 'Schnellkraft, Landung kontrollieren.' },

  // ---------- Hüftstreckung (Hinge) ----------
  { id: 'glute_bridge', name: 'Glute Bridge', pattern: 'hinge', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Rückenlage, Füße aufgestellt. Becken hochdrücken, bis Knie–Hüfte–Schulter eine Linie bilden. Gesäß oben 1 s anspannen.',
    why: 'Aktiviert das Gesäß, das bei vielen Ausdauersportlern zu wenig mitarbeitet.' },
  { id: 'rdl', name: 'Rumänisches Kreuzheben', pattern: 'hinge', cat: 'kraft', eq: 'kh', level: 1, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Hanteln vor den Oberschenkeln, Knie leicht gebeugt. Hüfte nach hinten schieben, Rücken gerade, bis Dehnung in der Oberschenkelrückseite. Hüfte nach vorn strecken.',
    why: 'Kräftigt hintere Kette (Gesäß, Beinbeuger, Rücken) – wichtig für Aero-Position und Laufabdruck.' },
  { id: 'hip_thrust', name: 'Hip Thrust mit Gewicht', pattern: 'hinge', cat: 'kraft', eq: 'kh', level: 2, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Schulterblätter auf einer Bank, Gewicht auf der Hüfte. Becken hochdrücken bis zur Linie, Kinn zur Brust, kurz halten.',
    why: 'Sehr gezieltes, schweres Gesäßtraining ohne Rückenbelastung.' },
  { id: 'trapbar', name: 'Kreuzheben (Trap Bar)', pattern: 'hinge', cat: 'kraft', eq: 'gym', level: 2, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'In der Trap Bar stehen, Hüfte tief, Brust raus. Stange mit gestreckten Armen durch Beinstreckung abheben, oben Hüfte strecken.',
    why: 'Maximalkraft der ganzen hinteren Kette, rückenfreundlicher als klassisches Kreuzheben.' },
  { id: 'bb_rdl', name: 'Rumänisches Kreuzheben mit Langhantel', pattern: 'hinge', cat: 'kraft', eq: 'gym', level: 2, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Stange schulterbreit im Obergriff vor den Oberschenkeln, Knie leicht gebeugt. Hüfte weit nach hinten schieben, Stange gleitet eng an den Beinen nach unten, Rücken bleibt gerade. Bis knapp unter die Knie, dann Hüfte nach vorn strecken.',
    why: 'Schwere Kraft für Gesäß und Oberschenkelrückseite – stärkt den Abdruck beim Laufen und die Aeroposition.' },
  { id: 'hip_thrust_bb', name: 'Hip Thrust mit Langhantel', pattern: 'hinge', cat: 'kraft', eq: 'gym', level: 2, type: 'reps', focus: ['rad', 'lauf'],
    cue: 'Schulterblätter auf der Bank, Langhantel mit Polster auf der Hüfte. Füße so aufstellen, dass die Schienbeine oben senkrecht stehen. Becken hochdrücken bis zur Linie, Gesäß 1 s anspannen, kontrolliert absenken.',
    why: 'Das Gesäß lässt sich hier am schwersten belasten – mehr Kraft für Tritt und Laufabdruck, ohne den Rücken zu belasten.' },
  { id: 'nordic', name: 'Nordic Hamstring Curl', pattern: 'hinge', cat: 'kraft', eq: 'koerper', level: 2, type: 'reps', maxReps: 6, focus: ['lauf'],
    cue: 'Kniend, Fersen unter einem Sofa verhaken oder von einem Partner halten lassen. Körper von Knie bis Kopf gerade, langsam nach vorn sinken lassen und so lange wie möglich bremsen, mit den Händen abfangen. Mit den Händen abdrücken und zurück. Wenige, saubere Wiederholungen.',
    why: 'Exzentrische Kraft der Oberschenkelrückseite – in Studien halbiert sie Zerrungen der Beinbeuger.' },

  // ---------- Einbeinig ----------
  { id: 'split_squat', name: 'Split Squat', pattern: 'single_leg', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Schrittstellung, hinteres Knie Richtung Boden absenken. Vorderes Knie bleibt über dem Fuß, Oberkörper aufrecht.',
    why: 'Einbeinige Kraft wie beim Laufschritt, deckt Seitenunterschiede auf.' },
  { id: 'step_up', name: 'Step-up auf Bank', pattern: 'single_leg', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Ganzen Fuß auf die Bank (Kniehöhe), nur mit dem oberen Bein hochdrücken, nicht vom unteren abstoßen. Langsam absenken.',
    why: 'Sehr laufspezifisch: Hüft- und Kniestabilität unter Last.' },
  { id: 'bulgarian', name: 'Bulgarische Kniebeuge', pattern: 'single_leg', cat: 'kraft', eq: 'kh', level: 2, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Hinterer Fuß auf der Bank, Hanteln in den Händen. Senkrecht absenken, Druck über die vordere Ferse nach oben.',
    why: 'Eine der wirksamsten Übungen für einbeinige Kraft und Hüftstabilität.' },
  { id: 'split_squat_kh', name: 'Split Squat mit Kurzhanteln', pattern: 'single_leg', cat: 'kraft', eq: 'kh', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Schrittstellung, in jeder Hand eine Kurzhantel. Hinteres Knie senkrecht Richtung Boden absenken, vorderes Knie bleibt über dem Fuß, Oberkörper aufrecht. Über die vordere Ferse hochdrücken.',
    why: 'Einbeinige Kraft mit Zusatzgewicht – einfacher auszubalancieren als die Bulgarische Kniebeuge.' },
  { id: 'sl_rdl', name: 'Einbeiniges Kreuzheben', pattern: 'single_leg', cat: 'kraft', eq: 'kh', level: 2, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Auf einem Bein stehen, Hüfte nach hinten, freies Bein nach hinten strecken, Becken bleibt waagerecht. Kontrolliert zurück.',
    why: 'Gleichgewicht, Gesäß und Beinbeuger – beugt Verletzungen der Oberschenkelrückseite vor.' },
  { id: 'pistol_box', name: 'Einbeinige Kniebeuge auf Box', pattern: 'single_leg', cat: 'kraft', eq: 'koerper', level: 3, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Auf einem Bein vor einer Box stehen, langsam hinsetzen (antippen) und einbeinig aufstehen. Knie nicht nach innen kippen.',
    why: 'Anspruchsvolle einbeinige Kraft ohne Gewichte.' },

  // ---------- Waden / Achillessehne ----------
  { id: 'calf_sl', name: 'Einbeiniges Wadenheben', pattern: 'calf', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Auf einer Stufe, Ferse tief absenken, dann ganz hoch auf den Fußballen. 1 s hoch, 2–3 s runter.',
    why: 'Belastbarkeit von Wade und Achillessehne – Laufverletzungen vorbeugen.' },
  { id: 'soleus', name: 'Wadenheben mit gebeugtem Knie', pattern: 'calf', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Knie ca. 30–45° gebeugt halten (z. B. sitzend mit Gewicht auf dem Knie oder stehend an der Wand), Ferse heben und langsam senken.',
    why: 'Trainiert den Schollenmuskel (Soleus), der beim Laufen die größte Last trägt.' },
  { id: 'calf_weighted', name: 'Wadenheben mit Kurzhantel', pattern: 'calf', cat: 'kraft', eq: 'kh', level: 2, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Einbeinig auf einer Stufe, Hantel in der Hand der Trainingsseite. Volle Amplitude, langsam ablassen.',
    why: 'Schwere Wadenkraft – erhöht die Sehnensteifigkeit für einen ökonomischen Laufschritt.' },
  { id: 'calf_machine', name: 'Wadenheben an der Maschine', pattern: 'calf', cat: 'kraft', eq: 'gym', level: 1, type: 'reps', focus: ['lauf'],
    cue: 'Schultern unter die Polster (oder Langhantel auf dem oberen Rücken), Fußballen auf der Kante. Ferse tief absenken, dann ganz hoch auf die Ballen. 1 s hoch, 2–3 s runter, Knie fast gestreckt.',
    why: 'Waden und Achillessehne mit schwerem Gewicht – macht die Sehne belastbarer und den Laufschritt ökonomischer.' },
  { id: 'sl_balance', name: 'Einbeinstand mit Fußgewölbe', pattern: 'foot', cat: 'stabi', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['lauf'],
    cue: 'Barfuß auf einem Bein, Knie leicht gebeugt. Fußgewölbe aktiv aufbauen: Ballen und Ferse bleiben am Boden, Zehen lang, das Gewölbe zieht sich nach oben („kurzer Fuß“). Becken waagerecht halten. Schwerer: Augen schließen oder auf einem Kissen stehen.',
    why: 'Kräftigt die kleinen Fußmuskeln und schult das Gleichgewicht – beides senkt nachweislich Laufverletzungen und Umknicken.' },

  // ---------- Hüftstabilität ----------
  { id: 'clamshell', name: 'Clamshell mit Band', pattern: 'hip', cat: 'stabi', eq: 'band', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Seitlage, Band über den Knien, Fersen zusammen. Oberes Knie öffnen, Becken bleibt still.',
    why: 'Kräftigt den mittleren Gesäßmuskel; stabilisiert Knie und Becken.' },
  { id: 'monster_walk', name: 'Monster Walk', pattern: 'hip', cat: 'stabi', eq: 'band', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Band um die Fußgelenke oder knapp über den Knien, leichte Kniebeuge. Kleine Schritte seitlich und diagonal, Spannung halten.',
    why: 'Hüftabduktoren – verhindert, dass die Knie beim Laufen nach innen kippen.' },
  { id: 'side_leg', name: 'Seitliches Beinheben', pattern: 'hip', cat: 'stabi', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Seitlage, unteres Bein gebeugt. Oberes Bein gestreckt, Zehen leicht nach unten, bis knapp über Hüfthöhe heben.',
    why: 'Hüftabduktoren ohne Hilfsmittel.' },
  { id: 'copenhagen', name: 'Copenhagen Plank', pattern: 'hip', cat: 'stabi', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['lauf'],
    cue: 'Seitstütz, oberes Bein liegt auf einer Bank, unteres Bein hängt frei oder wird angehoben. Einsteiger: Knie auf der Bank (kurzer Hebel), Fortgeschrittene: Fuß auf der Bank.',
    why: 'Adduktoren (Innenseite Oberschenkel) – schützt vor Leistenproblemen.' },
  { id: 'cable_abduction', name: 'Seitliches Beinheben am Kabelzug', pattern: 'hip', cat: 'stabi', eq: 'gym', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Manschette am äußeren Fußgelenk, Kabel kommt von unten vom anderen Bein. Mit der Hand am Gerät festhalten, aufrecht stehen. Bein gestreckt zur Seite führen, Becken bleibt waagerecht, langsam zurück. Alternativ: Abduktoren-Maschine im Sitzen.',
    why: 'Kräftigt den mittleren Gesäßmuskel mit genau dosierbarem Gewicht – Knie und Becken bleiben beim Laufen stabil.' },

  // ---------- Zug (Schwimmen) ----------
  { id: 'band_pulldown', name: 'Schwimmzug mit Band', pattern: 'pull', cat: 'kraft', eq: 'band', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Band oben fixiert, leicht vorgebeugt. Arme fast gestreckt von vorne-oben bis zur Hüfte ziehen, Ellbogen hoch halten (wie Unterwasserzug).',
    why: 'Sehr schwimmspezifisch: Latissimus und Zugphase.' },
  { id: 'inverted_row', name: 'Rudern unter dem Tisch', pattern: 'pull', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Unter einen stabilen Tisch legen, Tischkante schulterbreit greifen. Körper gerade, Brust zur Kante ziehen. Leichter: Knie anwinkeln.',
    why: 'Zugkraft für den Oberkörper ganz ohne Geräte.' },
  { id: 'row_kh', name: 'Einarmiges Kurzhantelrudern', pattern: 'pull', cat: 'kraft', eq: 'kh', level: 1, type: 'reps', perSide: true, focus: ['schwimmen'],
    cue: 'Hand und Knie auf der Bank, Rücken gerade. Hantel zur Hüfte ziehen, Schulterblatt nach hinten-unten.',
    why: 'Oberer Rücken und Latissimus, gleicht Haltung in Aeroposition aus.' },
  { id: 'pullup', name: 'Klimmzug', pattern: 'pull', cat: 'kraft', eq: 'stange', level: 2, type: 'reps', focus: ['schwimmen'],
    cue: 'Schulterbreiter Obergriff. Aus dem Hang Schulterblätter zuerst nach unten ziehen, dann Brust zur Stange. Langsam ablassen. Zur Not mit Band als Hilfe.',
    why: 'Maximalkraft für die Zugmuskulatur beim Schwimmen.' },
  { id: 'lat_pulldown', name: 'Latzug am Gerät', pattern: 'pull', cat: 'kraft', eq: 'gym', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Brust raus, Stange zur oberen Brust ziehen, Ellbogen nach unten-hinten. Kontrolliert zurück.',
    why: 'Zugkraft mit genau dosierbarem Gewicht.' },
  { id: 'band_row', name: 'Rudern mit Band', pattern: 'pull', cat: 'kraft', eq: 'band', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Band auf Brusthöhe befestigen (z. B. in der Tür), leicht in die Knie. Ellbogen eng am Körper nach hinten ziehen, Schulterblätter zusammen, langsam zurück.',
    why: 'Oberer Rücken und Latissimus – Rudern ohne Tisch oder Hanteln.' },
  { id: 'cable_row', name: 'Rudern am Kabelzug (sitzend)', pattern: 'pull', cat: 'kraft', eq: 'gym', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Aufrecht sitzen, Füße an der Platte, Knie leicht gebeugt. Griff zum Bauch ziehen, Ellbogen eng am Körper, Schulterblätter zusammen. Langsam nach vorn zurückgeben, ohne den Rücken rund zu machen.',
    why: 'Oberer Rücken und Latissimus mit genau dosierbarem Gewicht – kräftigt die Zugphase beim Schwimmen und hält die Schultern gerade.' },

  // ---------- Druck ----------
  { id: 'pushup', name: 'Liegestütz', pattern: 'push', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Hände etwas breiter als die Schultern, Körper bildet eine Linie. Brust bis knapp über den Boden. Leichter: Hände erhöht.',
    why: 'Brust, Trizeps und Schulterstabilität, gleichzeitig Rumpfspannung.' },
  { id: 'kh_press', name: 'Kurzhantel-Bankdrücken', pattern: 'push', cat: 'kraft', eq: 'kh', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Rückenlage auf der Bank, Schulterblätter zusammen. Hanteln kontrolliert zur Brust, nach oben drücken.',
    why: 'Druckkraft für Ausgleich zur vielen Zugarbeit.' },
  { id: 'bench_press', name: 'Bankdrücken mit Langhantel', pattern: 'push', cat: 'kraft', eq: 'gym', level: 2, type: 'reps', focus: ['schwimmen'],
    cue: 'Rückenlage auf der Bank, Füße fest am Boden, Schulterblätter zusammen. Stange etwas breiter als schulterbreit greifen, kontrolliert zur unteren Brust senken und nach oben drücken. Bei schwerem Gewicht mit Sicherung oder Partner.',
    why: 'Druckkraft für Brust, Schulter und Trizeps – Ausgleich zur vielen Zugarbeit beim Schwimmen.' },
  { id: 'chest_press', name: 'Brustpresse an der Maschine', pattern: 'push', cat: 'kraft', eq: 'gym', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Sitz so einstellen, dass die Griffe auf Brusthöhe sind. Rücken am Polster, Schulterblätter zusammen. Griffe nach vorn drücken, ohne die Ellbogen ganz durchzustrecken, langsam zurück.',
    why: 'Sichere Druckübung mit festem Bewegungsweg – gut für Einsteiger im Studio.' },

  // ---------- Schulter (Prävention) ----------
  { id: 'external_rot', name: 'Außenrotation mit Band', pattern: 'shoulder', cat: 'stabi', eq: 'band', level: 1, type: 'reps', perSide: true, focus: ['schwimmen'],
    cue: 'Ellbogen 90° gebeugt am Körper (Handtuch unter den Arm). Unterarm gegen das Band nach außen drehen, langsam zurück.',
    why: 'Rotatorenmanschette – beugt der „Schwimmerschulter" vor.' },
  { id: 'pull_apart', name: 'Band Pull-Apart', pattern: 'shoulder', cat: 'stabi', eq: 'band', level: 1, type: 'reps', focus: ['schwimmen', 'rad'],
    cue: 'Band schulterbreit vor der Brust, Arme gestreckt. Band auseinanderziehen, Schulterblätter zusammen, Schultern tief.',
    why: 'Oberer Rücken gegen die runde Haltung in der Aeroposition.' },
  { id: 'ytw', name: 'Y-T-W in Bauchlage', pattern: 'shoulder', cat: 'stabi', eq: 'koerper', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Bauchlage, Stirn auf einem Handtuch. Arme nacheinander als Y, T und W abheben, Daumen zeigen nach oben. Je 1 Wiederholung = Y+T+W.',
    why: 'Schulterblattmuskulatur ohne Hilfsmittel.' },
  { id: 'face_pull', name: 'Face Pull am Kabelzug', pattern: 'shoulder', cat: 'stabi', eq: 'gym', level: 1, type: 'reps', focus: ['schwimmen', 'rad'],
    cue: 'Seil am Kabelzug auf Stirnhöhe. Seil Richtung Gesicht ziehen, Ellbogen hoch und weit außen, am Ende die Hände nach außen drehen. Kurz halten, langsam zurück. Leichtes Gewicht, saubere Bewegung.',
    why: 'Hintere Schulter und Rotatorenmanschette – beugt der „Schwimmerschulter“ vor und hält die Haltung in Aeroposition gerade.' },

  // ---------- Rumpf ----------
  { id: 'plank', name: 'Unterarmstütz', pattern: 'core_anti_ext', cat: 'rumpf', eq: 'koerper', level: 1, type: 'time', focus: ['schwimmen', 'rad', 'lauf'],
    cue: 'Ellbogen unter den Schultern, Körper gerade Linie, Bauch und Gesäß fest. Nicht ins Hohlkreuz fallen.',
    why: 'Rumpfstabilität für eine stabile Wasserlage und ruhiges Becken beim Laufen.' },
  { id: 'dead_bug', name: 'Dead Bug', pattern: 'core_anti_ext', cat: 'rumpf', eq: 'koerper', level: 1, type: 'reps', focus: ['lauf', 'schwimmen'],
    cue: 'Rückenlage, Arme nach oben, Knie 90°. Unterer Rücken bleibt am Boden. Gegengleich Arm und Bein langsam strecken. 1 Wdh. = beide Seiten.',
    why: 'Rumpfkontrolle bei bewegten Armen und Beinen – wie beim Laufen und Schwimmen.' },
  { id: 'hollow', name: 'Hollow Hold', pattern: 'core_anti_ext', cat: 'rumpf', eq: 'koerper', level: 2, type: 'time', focus: ['schwimmen'],
    cue: 'Rückenlage, unterer Rücken gegen den Boden. Schultern und gestreckte Beine knapp abheben, Arme über den Kopf.',
    why: 'Körperspannung für eine gestreckte Lage im Wasser.' },
  { id: 'ab_wheel', name: 'Bauchroller (Ab Wheel)', pattern: 'core_anti_ext', cat: 'rumpf', eq: 'gym', level: 2, type: 'reps', focus: ['schwimmen', 'lauf'],
    cue: 'Kniend, Hände am Rad unter den Schultern. Bauch fest, Becken leicht eingerollt. Rad langsam nach vorn rollen, nur so weit, wie der Rücken nicht durchhängt, mit Bauchkraft zurückziehen.',
    why: 'Sehr starke Rumpfspannung gegen das Hohlkreuz – für eine stabile Wasserlage und ein ruhiges Becken.' },
  { id: 'side_plank', name: 'Seitstütz', pattern: 'core_lat', cat: 'rumpf', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Ellbogen unter der Schulter, Körper eine Linie, Hüfte hoch. Leichter: Knie auf dem Boden.',
    why: 'Seitliche Rumpfmuskeln halten das Becken beim Laufen stabil.' },
  { id: 'suitcase', name: 'Suitcase Carry', pattern: 'core_lat', cat: 'rumpf', eq: 'kh', level: 2, type: 'time', perSide: true, focus: ['lauf'],
    cue: 'Schwere Hantel in einer Hand, aufrecht gehen, ohne zur Seite zu kippen. Schultern waagerecht.',
    why: 'Seitliche Stabilität unter Last.' },
  { id: 'bird_dog', name: 'Bird Dog', pattern: 'core_rot', cat: 'rumpf', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'schwimmen'],
    cue: 'Vierfüßlerstand. Gegengleich Arm und Bein strecken, Becken bleibt waagerecht, kurz halten.',
    why: 'Verbindet Schulter und gegenüberliegende Hüfte – wie im Lauf- und Kraulzyklus.' },
  { id: 'pallof', name: 'Pallof Press', pattern: 'core_rot', cat: 'rumpf', eq: 'band', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'schwimmen'],
    cue: 'Seitlich zur Bandbefestigung stehen, Band vor der Brust. Arme gerade nach vorn drücken, ohne sich verdrehen zu lassen.',
    why: 'Anti-Rotation: Rumpf bleibt ruhig, während Arme und Beine arbeiten.' },

  // ---------- Sprungkraft ----------
  { id: 'pogo', name: 'Pogo-Sprünge', pattern: 'plyo', cat: 'plyo', eq: 'koerper', level: 1, type: 'reps', focus: ['lauf'],
    cue: 'Kleine, schnelle Sprünge auf den Fußballen, Knie fast gestreckt, kurzer Bodenkontakt („heißer Boden").',
    why: 'Reaktivkraft der Füße und Achillessehne – verbessert die Laufökonomie.' },
  { id: 'skip', name: 'A-Skips', pattern: 'plyo', cat: 'plyo', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Rhythmisches Hopserlauf-Muster, Knie aktiv anheben, Fuß unter dem Körper aufsetzen.',
    why: 'Laufkoordination und schneller Fußaufsatz.' },
  { id: 'lunge_jump', name: 'Ausfallschritt-Sprünge', pattern: 'plyo', cat: 'plyo', eq: 'koerper', level: 2, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Aus der Ausfallschrittposition hochspringen, in der Luft Beine wechseln, weich landen.',
    why: 'Einbeinige Schnellkraft.' },
  { id: 'sl_hop', name: 'Einbeinige Hüpfer', pattern: 'plyo', cat: 'plyo', eq: 'koerper', level: 3, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Auf einem Bein federnd hüpfen, Knie stabil über dem Fuß, kurzer Bodenkontakt.',
    why: 'Höchste Reaktivbelastung – nur mit guter Grundlage.' },

  // ---------- Beweglichkeit ----------
  { id: 'hip_flexor', name: 'Hüftbeuger-Dehnung kniend', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['rad', 'lauf'],
    cue: 'Kniender Ausfallschritt, Becken aufrichten (Gesäß anspannen), Hüfte leicht nach vorn schieben.',
    why: 'Gegen verkürzte Hüftbeuger durch lange Zeit in Aeroposition.' },
  { id: 'open_book', name: 'Open Book (Brustwirbelsäule)', pattern: 'mob_dyn', cat: 'mobility', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['schwimmen', 'rad'],
    cue: 'Seitlage, Knie 90° gebeugt. Oberen Arm wie ein Buch aufklappen, Blick folgt der Hand, Knie bleiben liegen.',
    why: 'Rotation der Brustwirbelsäule – für Atmung und Wasserlage beim Kraulen.' },
  { id: 'ankle_mob', name: 'Sprunggelenk an der Wand', pattern: 'mob_dyn', cat: 'mobility', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Schrittstellung vor der Wand, Knie über die Zehen zur Wand schieben, Ferse bleibt am Boden.',
    why: 'Beweglichkeit im Sprunggelenk entlastet Achillessehne und Knie.' },
  { id: 'wgs', name: "World's Greatest Stretch", pattern: 'mob_dyn', cat: 'mobility', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf', 'rad', 'schwimmen'],
    cue: 'Großer Ausfallschritt, Hand innen neben den vorderen Fuß, Ellbogen Richtung Boden, dann Arm nach oben aufdrehen.',
    why: 'Hüfte, Beinbeuger und Brustwirbelsäule in einer Übung.' },
  { id: 'pigeon', name: 'Taube (Gesäßdehnung)', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['rad', 'lauf'],
    cue: 'Vorderes Bein angewinkelt vor dem Körper, hinteres gestreckt. Oberkörper langsam nach vorn sinken lassen.',
    why: 'Lockert Gesäß und Hüftrotatoren.' },
  { id: 'band_dislocate', name: 'Schulterkreisen mit Band', pattern: 'mob_dyn', cat: 'mobility', eq: 'band', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Band weit greifen, mit gestreckten Armen über den Kopf nach hinten und zurück führen. Griff enger = schwerer.',
    why: 'Schulterbeweglichkeit für Überwasserphase und Neoprenanzug.' },
  { id: 'cat_cow', name: 'Katze-Kuh', pattern: 'mob_dyn', cat: 'mobility', eq: 'koerper', level: 1, type: 'reps', focus: ['rad', 'schwimmen', 'lauf'],
    cue: 'Vierfüßlerstand. Ausatmen: Rücken rund machen, Kinn zur Brust. Einatmen: Brust nach vorn schieben, leichtes Hohlkreuz, Blick nach vorn. Langsam im Atemrhythmus.',
    why: 'Mobilisiert die ganze Wirbelsäule – tut nach langen Stunden in Aeroposition gut.' },
  { id: 'leg_swing', name: 'Beinpendel', pattern: 'mob_dyn', cat: 'mobility', eq: 'koerper', level: 1, type: 'reps', perSide: true, focus: ['lauf'],
    cue: 'Seitlich an einer Wand abstützen. Das äußere Bein locker vor und zurück schwingen, Oberkörper bleibt aufrecht. Schwung langsam größer werden lassen.',
    why: 'Bereitet Hüfte, Beinbeuger und Hüftbeuger dynamisch auf Laufen und Sprünge vor.' },
  { id: 'deep_squat', name: 'Tiefe Hocke', pattern: 'mob_dyn', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', focus: ['lauf', 'rad'],
    cue: 'Füße etwas breiter als hüftbreit, ganz tief in die Hocke, Fersen am Boden. Ellbogen drücken die Knie sanft nach außen, Brust aufrichten, ruhig hin und her wiegen.',
    why: 'Öffnet Hüfte, Leiste und Sprunggelenke gleichzeitig.' },
  // libOnly: nur Bibliothek und Tauschen, der Plan wählt die Übung nicht von selbst
  { id: 'jefferson', name: 'Jefferson Curl', pattern: 'mob_dyn', cat: 'mobility', eq: 'kh', level: 2, type: 'reps', libOnly: true, focus: ['lauf', 'rad'],
    cue: 'Wichtig: ganz langsam, Wirbel für Wirbel mit rundem Rücken – nie den Rücken in einem Stück beugen. Auf einer Stufe oder Box stehen, Beine gestreckt, Knie nicht durchgedrückt. Leichte Kurzhantel oder Kettlebell mit beiden Händen vor den Oberschenkeln. Kinn zur Brust, dann Wirbel für Wirbel nach unten einrollen: Kopf, Brustwirbelsäule, Lendenwirbelsäule, zuletzt das Becken kippen. Unten 1–2 s hängen lassen, dann von unten nach oben Wirbel für Wirbel aufrollen, der Kopf kommt zuletzt. Je Richtung mindestens 5–6 s, nie ruckartig. Mit sehr leichtem Gewicht beginnen und nur langsam steigern; bei Rückenbeschwerden weglassen. Hinweis: Die Animation zeigt den Rücken aus technischen Gründen gerade und entspricht der Bewegung nicht ganz – in Wirklichkeit rollt sich der Rücken rund ein.',
    why: 'Beweglichkeit von Beinrückseite und Wirbelsäule unter Last – kräftigt Rückenstrecker und Beinbeuger über die volle Bewegung, hilft bei tiefer Aeroposition und langem Laufschritt.' },
  { id: 'ham_stretch', name: 'Beinrückseite dehnen im Stand', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Ferse vor dem Körper aufsetzen, Zehen zeigen nach oben, Bein gestreckt. Hinteres Knie beugen, mit geradem Rücken aus der Hüfte nach vorn neigen, bis es hinten im Oberschenkel zieht.',
    why: 'Hält die Oberschenkelrückseite geschmeidig – entlastet den unteren Rücken auf dem Rad.' },
  { id: 'calf_stretch', name: 'Wadendehnung an der Wand', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['lauf'],
    cue: 'Hände an die Wand, hinteres Bein gestreckt, Ferse bleibt am Boden. Hüfte nach vorn schieben, bis die Wade zieht. Danach mit leicht gebeugtem Knie für die tiefe Wade wiederholen.',
    why: 'Wade und Achillessehne nach dem Training lockern.' },
  { id: 'child_pose', name: 'Kindhaltung (Rücken & Latissimus)', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', focus: ['schwimmen', 'rad'],
    cue: 'Aus dem Fersensitz Oberkörper nach vorn ablegen, Arme weit nach vorn strecken. Gesäß Richtung Fersen sinken lassen, ruhig in den Rücken atmen.',
    why: 'Dehnt Latissimus und Rückenstrecker – entspannt nach Schwimmen und langen Radeinheiten.' },
  { id: 'quad_stretch', name: 'Oberschenkel vorn dehnen im Stand', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['lauf', 'rad'],
    cue: 'Aufrecht stehen, mit einer Hand an der Wand abstützen. Fußgelenk greifen und die Ferse Richtung Gesäß ziehen. Knie zeigt nach unten, Bauch fest, Becken leicht nach vorn schieben.',
    why: 'Lockert die vordere Oberschenkelmuskulatur nach Laufen und Radfahren – entlastet Knie und Hüftbeuger.' },
  { id: 'chest_stretch', name: 'Brustdehnung an der Wand', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['schwimmen', 'rad'],
    cue: 'Hand und Unterarm hinter dir auf Schulterhöhe an Wand oder Türrahmen legen. Mit einem kleinen Schritt nach vorn den Oberkörper langsam von der Wand wegdrehen, bis es in Brust und vorderer Schulter zieht.',
    why: 'Öffnet die Brust nach dem Kraulen und gegen die runde Haltung auf dem Rad.' },
  { id: 'side_stretch', name: 'Seitdehnung im Stand (Latissimus)', pattern: 'mob_stretch', cat: 'mobility', eq: 'koerper', level: 1, type: 'time', perSide: true, focus: ['schwimmen'],
    cue: 'Hüftbreit stehen, beide Arme über den Kopf, eine Hand fasst das andere Handgelenk. Oberkörper zur Seite neigen und mit dem Arm lang nach oben ziehen. Nicht nach vorn kippen, ruhig in die Flanke atmen.',
    why: 'Dehnt Latissimus und Flanke – die Hauptzugmuskeln beim Schwimmen.' },
];

export const byId = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));

// Körperliche Schwachstellen und die Übungen, die gezielt daran arbeiten
export const WEAK_SPOTS = {
  achilles: 'Achillessehne & Wade',
  knie: 'Knie',
  huefte: 'Hüftstabilität (Knie knickt ein)',
  ruecken: 'Unterer Rücken',
  schulter: 'Schulter',
  nacken: 'Nacken & oberer Rücken',
  rumpf: 'Rumpfstabilität',
  beinbeuger: 'Oberschenkelrückseite',
  leiste: 'Leiste & Adduktoren',
  beweglichkeit: 'Beweglichkeit Hüfte',
  balance: 'Gleichgewicht & Fußstabilität',
};

const TARGETS = {
  achilles: ['calf_sl', 'soleus', 'calf_weighted', 'calf_machine', 'pogo', 'ankle_mob', 'skip', 'calf_stretch'],
  // Knie: Hüft- plus Kniekräftigung wirkt bei Kniescheibenschmerz besser als Knie allein (Cochrane 2015)
  knie: ['step_up', 'split_squat', 'split_squat_kh', 'bulgarian', 'pistol_box', 'goblet', 'leg_press', 'monster_walk', 'clamshell', 'side_leg', 'cable_abduction', 'sl_rdl', 'sl_balance'],
  huefte: ['clamshell', 'monster_walk', 'side_leg', 'cable_abduction', 'sl_rdl', 'step_up', 'glute_bridge', 'hip_thrust', 'hip_thrust_bb', 'side_plank', 'bulgarian'],
  ruecken: ['glute_bridge', 'hip_thrust', 'hip_thrust_bb', 'rdl', 'bird_dog', 'dead_bug', 'side_plank', 'pallof', 'suitcase', 'hip_flexor', 'cat_cow', 'child_pose'],
  schulter: ['external_rot', 'pull_apart', 'ytw', 'face_pull', 'band_dislocate', 'row_kh', 'cable_row', 'band_pulldown', 'band_row', 'inverted_row', 'pushup', 'chest_stretch', 'side_stretch'],
  nacken: ['pull_apart', 'ytw', 'face_pull', 'open_book', 'row_kh', 'cable_row', 'band_row', 'inverted_row', 'wgs', 'cat_cow', 'chest_stretch'],
  rumpf: ['plank', 'dead_bug', 'hollow', 'ab_wheel', 'side_plank', 'suitcase', 'bird_dog', 'pallof'],
  beinbeuger: ['nordic', 'rdl', 'bb_rdl', 'sl_rdl', 'trapbar', 'glute_bridge', 'hip_thrust', 'hip_thrust_bb', 'wgs', 'ham_stretch', 'leg_swing'],
  leiste: ['copenhagen', 'goblet', 'wgs', 'monster_walk', 'deep_squat'],
  beweglichkeit: ['hip_flexor', 'pigeon', 'wgs', 'open_book', 'ankle_mob', 'deep_squat', 'leg_swing', 'ham_stretch', 'quad_stretch', 'jefferson'],
  balance: ['sl_balance', 'sl_rdl', 'pistol_box', 'step_up', 'sl_hop', 'pogo', 'calf_sl'],
};
for (const e of EXERCISES) e.targets = Object.keys(TARGETS).filter((k) => TARGETS[k].includes(e.id));

// Aktivierungsübungen für den P.A.R.R.-Aufbau (alle Plan-Einheiten): leicht, gezielt,
// machen Gesäß, Fuß, Schulterblatt und Rumpf vor dem Kräftigen „wach“. region: unten / oben
const ACTIVATION = {
  clamshell: 'unten', side_leg: 'unten', monster_walk: 'unten', glute_bridge: 'unten', sl_balance: 'unten',
  ytw: 'oben', pull_apart: 'oben', external_rot: 'oben', dead_bug: 'oben', bird_dog: 'oben',
};
for (const e of EXERCISES) if (ACTIVATION[e.id]) { e.act = true; e.region = ACTIVATION[e.id]; }

// ---------------------------------------------------------------- Evidenz
// Quellen (PubMed, DOI). Ausführliche Tabelle in EVIDENZ.md.
export const SOURCES = {
  llanos24: { cite: 'Llanos-Lagos et al. 2024, Sports Med – Krafttraining und Laufökonomie (Metaanalyse)', doi: '10.1007/s40279-023-01978-y' },
  llanos24b: { cite: 'Llanos-Lagos et al. 2024, Sports Med – Krafttrainingsmethoden und Laufleistung (Metaanalyse)', doi: '10.1007/s40279-024-02018-z' },
  blagrove18: { cite: 'Blagrove et al. 2018, Sports Med – Krafttraining und Leistungsfaktoren im Laufen (Review)', doi: '10.1007/s40279-017-0835-7' },
  ronnestad14: { cite: 'Rønnestad & Mujika 2014, Scand J Med Sci Sports – Krafttraining für Lauf und Rad (Review)', doi: '10.1111/sms.12104' },
  ronnestad10: { cite: 'Rønnestad et al. 2010, Eur J Appl Physiol – Krafterhalt mit 1 Einheit/Woche in der Saison', doi: '10.1007/s00421-010-1622-4' },
  balsalobre16: { cite: 'Balsalobre-Fernández et al. 2016, J Strength Cond Res – Krafttraining und Laufökonomie (Metaanalyse)', doi: '10.1519/JSC.0000000000001316' },
  lauersen14: { cite: 'Lauersen et al. 2014, Br J Sports Med – Verletzungsprävention: Kraft, Propriozeption, Dehnen (Metaanalyse)', doi: '10.1136/bjsports-2013-092538' },
  vandyk19: { cite: 'van Dyk et al. 2019, Br J Sports Med – Nordic Hamstring halbiert Zerrungen (Metaanalyse)', doi: '10.1136/bjsports-2018-100045' },
  haroy19: { cite: 'Harøy et al. 2019, Br J Sports Med – Copenhagen-Programm gegen Leistenprobleme (RCT)', doi: '10.1136/bjsports-2017-098937' },
  taddei20: { cite: 'Taddei et al. 2020, Am J Sports Med – Fußkräftigung senkt Laufverletzungen (RCT)', doi: '10.1177/0363546520969205' },
  heijden15: { cite: 'van der Heijden et al. 2015, Cochrane – Training bei Kniescheibenschmerz', doi: '10.1002/14651858.CD010387.pub2' },
  andersson17: { cite: 'Andersson et al. 2017, Br J Sports Med – Schulter-Präventionsprogramm (RCT)', doi: '10.1136/bjsports-2016-096226' },
  yoma22: { cite: 'Yoma et al. 2022, J Sport Rehabil – Schulterprävention bei Schwimmern', doi: '10.1123/jsr.2021-0403' },
  behm16: { cite: 'Behm et al. 2016, Appl Physiol Nutr Metab – Dehnen: Beweglichkeit, Leistung, Verletzungen (Review)', doi: '10.1139/apnm-2015-0235' },
  thorborg17: { cite: 'Thorborg et al. 2017, Br J Sports Med – Aufwärmprogramm FIFA 11+ senkt Verletzungen (Metaanalyse)', doi: '10.1136/bjsports-2016-097066' },
  mcgowan15: { cite: 'McGowan et al. 2015, Sports Med – Aufwärmstrategien (Review)', doi: '10.1007/s40279-015-0376-x' },
  beyer15: { cite: 'Beyer et al. 2015, Am J Sports Med – Schweres langsames Wadentraining bei Achillessehnenbeschwerden (RCT)', doi: '10.1177/0363546515584760' },
  distefano09: { cite: 'Distefano et al. 2009, J Orthop Sports Phys Ther – Gesäßaktivität verschiedener Übungen (EMG)', doi: '10.2519/jospt.2009.2796' },
  hubscher10: { cite: 'Hübscher et al. 2010, Med Sci Sports Exerc – Gleichgewichts- und neuromuskuläres Training (Review)', doi: '10.1249/MSS.0b013e3181b88d37' },
  crowley17: { cite: 'Crowley et al. 2017, Sports Med – Krafttraining und Schwimmleistung (Review)', doi: '10.1007/s40279-017-0730-2' },
  hayden21: { cite: 'Hayden et al. 2021, Cochrane – Übungstherapie bei chronischem Rückenschmerz', doi: '10.1002/14651858.CD009790.pub2' },
  etxebarria19: { cite: 'Etxebarria et al. 2019, Sports – Training und Belastbarkeit im Triathlon (Review)', doi: '10.3390/sports7050101' },
  acsm09: { cite: 'American College of Sports Medicine 2009, Med Sci Sports Exerc – Progression im Krafttraining (Position Stand)', doi: '10.1249/MSS.0b013e3181915670' },
  yona26: { cite: 'Yona et al. 2026, Int J Sports Phys Ther – Jefferson Curl vs. Rumänisches Kreuzheben (EMG)', doi: '10.26603/001c.172559' },
  alizadeh23: { cite: 'Alizadeh et al. 2023, Sports Med – Krafttraining verbessert die Beweglichkeit (Metaanalyse)', doi: '10.1007/s40279-022-01804-x' },
  zourdos16: { cite: 'Zourdos et al. 2016, J Strength Cond Res – RPE-Skala nach Wiederholungen in Reserve', doi: '10.1519/JSC.0000000000001049' },
};

// g: 3 = stark (genau diese Übung bzw. Trainingsform in Metaanalysen/RCTs mit Verletzungs- oder
// Leistungsendpunkt), 2 = moderat (Übungsart belegt, Übung ist typischer Vertreter),
// 1 = begrenzt (Muskelaktivität, Kurzzeiteffekte oder Expertenkonsens)
const EVIDENCE = {
  // Kniebeuge
  squat_bw: [2, 'Beinkraft verbessert die Laufökonomie; ohne Zusatzgewicht eher Kraftausdauer – der größte Effekt kommt von schweren Lasten.', ['llanos24', 'blagrove18']],
  goblet: [2, 'Beinkrafttraining verbessert Laufökonomie und senkt Überlastungsverletzungen; schwer genug nur mit passendem Gewicht.', ['llanos24', 'lauersen14']],
  back_squat: [3, 'Schwere Kniebeugen (3–4 × 4–8) verbessern Laufökonomie und Radleistung ohne nennenswerten Muskelzuwachs.', ['ronnestad14', 'balsalobre16', 'llanos24']],
  leg_press: [3, 'Teil der schweren Programme, mit denen Radfahrer in Studien Leistung und Effizienz steigerten.', ['ronnestad14', 'ronnestad10']],
  jump_squat: [2, 'Sprungtraining verbessert die Laufökonomie, besonders kombiniert mit schwerem Krafttraining.', ['llanos24b', 'blagrove18']],
  // Hüftstreckung
  glute_bridge: [2, 'Krafttraining senkt Verletzungen, Übungstherapie hilft bei Rückenschmerz; für Trainierte als Kraftreiz eher leicht – gut zum Aktivieren.', ['lauersen14', 'hayden21']],
  rdl: [2, 'Schwere Hüftstreckung gehört zu den Programmen, die Laufökonomie verbessern und Verletzungen senken.', ['llanos24', 'lauersen14']],
  hip_thrust: [2, 'Schwere Gesäßarbeit für Abdruck und Tritt; als Übungsart belegt, Einzelstudien zur Ausdauerleistung fehlen.', ['llanos24', 'lauersen14']],
  trapbar: [2, 'Schweres Mehrgelenktraining verbessert Laufökonomie und Kraft am Rad.', ['ronnestad14', 'balsalobre16']],
  bb_rdl: [2, 'Schwere Hüftstreckung gehört zu den Programmen, die Laufökonomie verbessern und Verletzungen senken.', ['llanos24', 'lauersen14']],
  hip_thrust_bb: [2, 'Schwere Gesäßarbeit für Abdruck und Tritt; als Übungsart belegt.', ['llanos24', 'lauersen14']],
  nordic: [3, 'Programme mit Nordic Hamstring Curls halbieren Zerrungen der Oberschenkelrückseite – schon wenige Wiederholungen pro Woche reichen.', ['vandyk19']],
  // Einbeinig
  split_squat: [2, 'Bein- und Hüftkräftigung senkt Verletzungen und hilft bei Kniescheibenschmerz.', ['lauersen14', 'heijden15']],
  step_up: [2, 'Bein- und Hüftkräftigung senkt Verletzungen und hilft bei Kniescheibenschmerz.', ['lauersen14', 'heijden15']],
  bulgarian: [2, 'Einbeinige Kraft unter Last; Bein- und Hüftkräftigung ist bei Knieproblemen wirksam.', ['lauersen14', 'heijden15']],
  split_squat_kh: [2, 'Bein- und Hüftkräftigung senkt Verletzungen und hilft bei Kniescheibenschmerz.', ['lauersen14', 'heijden15']],
  sl_rdl: [2, 'Verbindet Kraft der Beinrückseite mit Gleichgewicht – beides senkt Verletzungen.', ['lauersen14', 'hubscher10']],
  pistol_box: [2, 'Einbeinige Kraft und Kniekontrolle; Hüft- plus Kniekräftigung ist bei Knieproblemen wirksam.', ['heijden15', 'hubscher10']],
  // Wade
  calf_sl: [2, 'Wadenkraft schützt die Achillessehne; langsame, schwere Ausführung wirkt bei Sehnenbeschwerden.', ['beyer15', 'lauersen14']],
  soleus: [2, 'Der Schollenmuskel trägt beim Laufen die größte Last; gebeugtes Wadenheben war Teil des wirksamen Sehnenprogramms.', ['beyer15']],
  calf_weighted: [2, 'Schweres, langsames Wadenheben macht die Achillessehne belastbarer.', ['beyer15', 'ronnestad14']],
  calf_machine: [2, 'Schweres, langsames Wadenheben an Geräten war das Studienprogramm bei Achillessehnenbeschwerden.', ['beyer15']],
  sl_balance: [3, 'Fußmuskeltraining senkte Laufverletzungen im RCT, Gleichgewichtstraining senkt Umknicken deutlich.', ['taddei20', 'hubscher10']],
  // Hüftstabilität
  clamshell: [2, 'Teil wirksamer Hüftprogramme bei Knieschmerz; mittlere Gesäßaktivität – ideal zum Aktivieren.', ['heijden15', 'distefano09']],
  monster_walk: [2, 'Hohe Aktivität des mittleren Gesäßmuskels; Hüftkräftigung hilft bei Knieschmerz.', ['distefano09', 'heijden15']],
  side_leg: [2, 'Höchste Aktivität des mittleren Gesäßmuskels im EMG-Vergleich; Hüftkräftigung hilft bei Knieschmerz.', ['distefano09', 'heijden15']],
  copenhagen: [3, 'Das Copenhagen-Programm senkte Leistenprobleme im RCT um rund 40 %.', ['haroy19']],
  cable_abduction: [2, 'Seitliches Beinheben aktiviert den mittleren Gesäßmuskel am stärksten; am Kabel gut steigerbar.', ['distefano09', 'heijden15']],
  // Zug
  band_pulldown: [2, 'Schwimmnahes Zugtraining; an Land trainierte Zugkraft hängt mit Schwimmtempo zusammen, die Übertragung ist moderat.', ['crowley17']],
  inverted_row: [2, 'Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken.', ['yoma22', 'crowley17']],
  row_kh: [2, 'Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken.', ['yoma22', 'crowley17']],
  pullup: [2, 'Zugkraft hängt mit Schwimmleistung zusammen; die Übertragung von Landtraining ist moderat.', ['crowley17']],
  lat_pulldown: [2, 'Zugkraft hängt mit Schwimmleistung zusammen; die Übertragung von Landtraining ist moderat.', ['crowley17']],
  band_row: [2, 'Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken.', ['yoma22']],
  cable_row: [2, 'Kräftigt die Schulterblattmuskeln, die in Präventionsprogrammen Schulterschmerz bei Schwimmern senken.', ['yoma22', 'crowley17']],
  // Druck
  pushup: [1, 'Für Schwimmen wenig spezifisch; dient dem Gleichgewicht der Schultermuskeln und der Schulterblattkontrolle.', ['crowley17', 'lauersen14']],
  kh_press: [1, 'Für Schwimmen wenig spezifisch; Ausgleich zu den Zugübungen.', ['crowley17']],
  bench_press: [1, 'Für Schwimmen wenig spezifisch; Ausgleich zu den Zugübungen.', ['crowley17']],
  chest_press: [1, 'Für Schwimmen wenig spezifisch; Ausgleich zu den Zugübungen.', ['crowley17']],
  // Schulter
  external_rot: [3, 'Außenrotation ist Kern der Programme, die Schulterprobleme bei Überkopfsportlern und Schwimmern senken.', ['andersson17', 'yoma22']],
  pull_apart: [2, 'Kräftigt die Schulterblattmuskeln – Teil wirksamer Schulterprävention bei Schwimmern.', ['yoma22']],
  ytw: [2, 'Schulterblattkontrolle und Außenrotation – Bausteine wirksamer Schulterprävention.', ['andersson17', 'yoma22']],
  face_pull: [2, 'Außenrotation plus Schulterblattmuskeln – Bausteine wirksamer Schulterprävention.', ['andersson17', 'yoma22']],
  // Rumpf
  plank: [2, 'Übungstherapie mit Rumpfarbeit hilft bei Rückenschmerz; ein direkter Leistungseffekt im Ausdauersport ist kaum belegt.', ['hayden21']],
  dead_bug: [2, 'Klassische Übung der Rückentherapie; trainiert die Rumpfspannung bei bewegten Armen und Beinen.', ['hayden21']],
  hollow: [1, 'Rumpfspannung für die Wasserlage; eigene Studien fehlen.', ['hayden21']],
  ab_wheel: [1, 'Sehr hohe Bauchmuskelaktivität; Studien zum Ausdauersport fehlen.', ['hayden21']],
  side_plank: [2, 'Rumpf- und seitliche Hüftmuskulatur; Teil vieler wirksamer Rücken- und Präventionsprogramme.', ['hayden21', 'thorborg17']],
  suitcase: [1, 'Seitliche Rumpfstabilität unter Last; eigene Studien fehlen.', ['hayden21']],
  bird_dog: [2, 'Klassische Übung der Rückentherapie mit wenig Wirbelsäulenbelastung.', ['hayden21']],
  pallof: [1, 'Rotationsstabilität; eigene Studien fehlen.', ['hayden21']],
  // Sprungkraft
  pogo: [2, 'Sprungtraining verbessert Laufökonomie und Steifigkeit von Sehne und Wade.', ['llanos24b', 'blagrove18']],
  skip: [1, 'Lauf-ABC für Technik und Koordination; kaum eigene Studien.', ['blagrove18']],
  lunge_jump: [2, 'Sprungtraining verbessert Laufökonomie, besonders zusammen mit Krafttraining.', ['llanos24b', 'blagrove18']],
  sl_hop: [2, 'Einbeiniges Sprung- und Landetraining verbessert Laufökonomie und Kniekontrolle.', ['llanos24b', 'hubscher10']],
  // Mobility zum Aufwärmen
  hip_flexor: [1, 'Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen.', ['behm16', 'lauersen14']],
  open_book: [1, 'Dynamische Mobility für die Brustwirbelsäule; kurzfristig mehr Beweglichkeit, eigene Studien fehlen.', ['behm16']],
  ankle_mob: [1, 'Kurzfristig mehr Beweglichkeit im Sprunggelenk; eigene Studien fehlen.', ['behm16']],
  wgs: [2, 'Dynamisches Aufwärmen verbessert die Leistung leicht; strukturierte Aufwärmprogramme senken Verletzungen.', ['behm16', 'thorborg17']],
  band_dislocate: [1, 'Dynamische Schulter-Mobility zum Aufwärmen; eigene Studien fehlen.', ['mcgowan15']],
  cat_cow: [1, 'Sanfte Wirbelsäulen-Mobility; Teil vieler Rückenprogramme.', ['hayden21']],
  leg_swing: [2, 'Dynamisches Dehnen im Aufwärmen verbessert die Leistung leicht.', ['behm16', 'mcgowan15']],
  deep_squat: [1, 'Beweglichkeit in Hüfte und Sprunggelenk; eigene Studien fehlen.', ['behm16']],
  jefferson: [1, 'Im EMG mehr Aktivität von Rückenstrecker und Beinbeuger als beim Rumänischen Kreuzheben mit gleichem Gewicht. Krafttraining über die volle Bewegung macht ähnlich beweglich wie Dehnen. Studien zu Verletzungen oder Ausdauerleistung fehlen.', ['yona26', 'alizadeh23']],
  // Dehnen zum Abschluss
  pigeon: [1, 'Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen.', ['behm16', 'lauersen14']],
  ham_stretch: [1, 'Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Zerrungen – dafür Nordic Curls.', ['behm16', 'lauersen14']],
  calf_stretch: [1, 'Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen.', ['behm16', 'lauersen14']],
  child_pose: [1, 'Entspannung und Beweglichkeit für Rücken und Latissimus; eigene Studien fehlen.', ['behm16']],
  quad_stretch: [1, 'Statisches Dehnen bringt Beweglichkeit, schützt aber nicht vor Verletzungen.', ['behm16', 'lauersen14']],
  chest_stretch: [2, 'Brustdehnung war Teil des Programms, das Schulterschmerz bei Schwimmern senkte.', ['yoma22', 'behm16']],
  side_stretch: [1, 'Beweglichkeit für Latissimus und Überkopfposition; eigene Studien fehlen.', ['behm16']],
};
export const EVIDENCE_LEVELS = { 3: 'stark', 2: 'moderat', 1: 'begrenzt' };
for (const e of EXERCISES) {
  const ev = EVIDENCE[e.id];
  if (ev) e.evidence = { g: ev[0], note: ev[1], src: ev[2] };
}

export const PATTERNS = {
  squat: 'Kniebeuge', hinge: 'Hüftstreckung', single_leg: 'Einbeinig', calf: 'Wade/Achillessehne', foot: 'Fuß & Gleichgewicht',
  hip: 'Hüftstabilität', pull: 'Zug', push: 'Druck', shoulder: 'Schulter',
  core_anti_ext: 'Rumpf vorn', core_lat: 'Rumpf seitlich', core_rot: 'Rumpf Rotation',
  plyo: 'Sprungkraft', mob_dyn: 'Mobility zum Aufwärmen', mob_stretch: 'Dehnen zum Abschluss',
};

// Athletik-Tests (grobe Richtwerte für Ausdauersportler, keine Normtabelle)
// weak: Schwachstellen, die gelten, solange der letzte Wert unter dem Richtwert liegt
export const TESTS = [
  { id: 'plank', name: 'Unterarmstütz', short: 'Unterarmstütz', unit: 's', ref: 120, weak: ['rumpf'],
    how: 'So lange wie möglich halten, Abbruch sobald die Hüfte durchhängt oder nach oben geht.' },
  { id: 'side_plank', name: 'Seitstütz (schwächere Seite)', short: 'Seitstütz', unit: 's', ref: 60, weak: ['rumpf', 'huefte'],
    how: 'Beide Seiten testen, die schwächere eintragen. Seitenunterschied über 10 % gezielt angehen.' },
  { id: 'calf', name: 'Einbeiniges Wadenheben (schwächere Seite)', short: 'Wadenheben', unit: 'Wdh.', ref: 25, weak: ['achilles'],
    how: 'Auf einer Stufe, volle Amplitude, Takt 1 s hoch / 1 s runter, bis keine saubere Wiederholung mehr geht.' },
  { id: 'sl_bridge', name: 'Einbeinige Glute Bridge (schwächere Seite)', short: 'Einbeinige Bridge', unit: 'Wdh.', ref: 20, weak: ['huefte', 'beinbeuger'],
    how: 'Ferse auf dem Boden, freies Bein gestreckt in Verlängerung. Becken bleibt waagerecht.' },
  { id: 'sl_squat', name: 'Einbeinige Kniebeuge auf Box (schwächere Seite)', short: 'Einbeinige Kniebeuge', unit: 'Wdh.', ref: 10, weak: ['knie', 'huefte'],
    how: 'Box/Stuhl in Kniehöhe. Nur Wiederholungen zählen, bei denen das Knie nicht nach innen kippt.' },
  { id: 'pushup', name: 'Liegestütze am Stück', short: 'Liegestütze', unit: 'Wdh.', ref: 20, weak: ['schulter'],
    how: 'Brust bis eine Faust über dem Boden, Körper bleibt gerade.' },
  { id: 'balance', name: 'Einbeinstand mit geschlossenen Augen (schwächere Seite)', short: 'Einbeinstand', unit: 's', ref: 30, weak: ['balance'],
    how: 'Barfuß, Hände an der Hüfte. Zeit stoppen, sobald der Fuß sich bewegt oder das andere Bein aufsetzt.' },
];
