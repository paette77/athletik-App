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
  { id: 'copenhagen', name: 'Copenhagen Plank', pattern: 'hip', cat: 'stabi', eq: 'koerper', level: 2, type: 'time', perSide: true, focus: ['lauf'],
    cue: 'Seitstütz, oberes Bein liegt auf einer Bank (Knie für leichter, Fuß für schwerer), unteres Bein hängt frei oder wird angehoben.',
    why: 'Adduktoren (Innenseite Oberschenkel) – schützt vor Leistenproblemen.' },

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

  // ---------- Druck ----------
  { id: 'pushup', name: 'Liegestütz', pattern: 'push', cat: 'kraft', eq: 'koerper', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Hände etwas breiter als die Schultern, Körper bildet eine Linie. Brust bis knapp über den Boden. Leichter: Hände erhöht.',
    why: 'Brust, Trizeps und Schulterstabilität, gleichzeitig Rumpfspannung.' },
  { id: 'kh_press', name: 'Kurzhantel-Bankdrücken', pattern: 'push', cat: 'kraft', eq: 'kh', level: 1, type: 'reps', focus: ['schwimmen'],
    cue: 'Rückenlage auf der Bank, Schulterblätter zusammen. Hanteln kontrolliert zur Brust, nach oben drücken.',
    why: 'Druckkraft für Ausgleich zur vielen Zugarbeit.' },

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
  achilles: ['calf_sl', 'soleus', 'calf_weighted', 'pogo', 'ankle_mob', 'skip', 'calf_stretch'],
  knie: ['step_up', 'split_squat', 'bulgarian', 'pistol_box', 'goblet', 'monster_walk', 'clamshell', 'sl_rdl'],
  huefte: ['clamshell', 'monster_walk', 'side_leg', 'sl_rdl', 'step_up', 'glute_bridge', 'hip_thrust', 'side_plank', 'bulgarian'],
  ruecken: ['glute_bridge', 'hip_thrust', 'rdl', 'bird_dog', 'dead_bug', 'side_plank', 'pallof', 'suitcase', 'hip_flexor', 'cat_cow', 'child_pose'],
  schulter: ['external_rot', 'pull_apart', 'ytw', 'band_dislocate', 'row_kh', 'band_pulldown', 'band_row', 'inverted_row', 'pushup', 'chest_stretch', 'side_stretch'],
  nacken: ['pull_apart', 'ytw', 'open_book', 'row_kh', 'band_row', 'inverted_row', 'wgs', 'cat_cow', 'chest_stretch'],
  rumpf: ['plank', 'dead_bug', 'hollow', 'side_plank', 'suitcase', 'bird_dog', 'pallof'],
  beinbeuger: ['rdl', 'sl_rdl', 'trapbar', 'glute_bridge', 'hip_thrust', 'wgs', 'ham_stretch', 'leg_swing'],
  leiste: ['copenhagen', 'goblet', 'wgs', 'monster_walk', 'deep_squat'],
  beweglichkeit: ['hip_flexor', 'pigeon', 'wgs', 'open_book', 'ankle_mob', 'deep_squat', 'leg_swing', 'ham_stretch', 'quad_stretch'],
  balance: ['sl_rdl', 'pistol_box', 'step_up', 'sl_hop', 'pogo', 'calf_sl'],
};
for (const e of EXERCISES) e.targets = Object.keys(TARGETS).filter((k) => TARGETS[k].includes(e.id));

export const PATTERNS = {
  squat: 'Kniebeuge', hinge: 'Hüftstreckung', single_leg: 'Einbeinig', calf: 'Wade/Achillessehne',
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
