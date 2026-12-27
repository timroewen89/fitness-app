/* Trainingsprogramma van Momentum: vier korte full-body kettlebelltrainingen per week.
   DOM-vrij, zodat de browser (window.MomentumProgram) en de Node-tests dezelfde
   gegevens gebruiken. */
(function (global, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else global.MomentumProgram = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var VERSION = 3;
  var REST_SECONDS = 45;
  var WARMUP_MINUTES = 3;
  var COOLDOWN_MINUTES = 2;
  var CHANGEOVER_SECONDS = 20;

  /* level kiest per oefening het gewicht uit kg: [licht, midden, zwaar]. */
  var phases = [
    { min: 1, max: 2, label: "Rustige herstart", sets: 2, level: 0, detail: "Techniek en gewenning staan voorop." },
    { min: 3, max: 4, label: "Basis opbouwen", sets: 3, level: 0, detail: "Een extra set per oefening, zelfde gewicht." },
    { min: 5, max: 8, label: "Sterker en fitter", sets: 3, level: 1, detail: "Een stap zwaarder waar de techniek dat toelaat." },
    { min: 9, max: 11, label: "Kracht verdiepen", sets: 3, level: 2, detail: "Je zwaarste kettlebells, zelfde trainingsduur." },
    { min: 12, max: 12, label: "Herstelweek", sets: 2, level: 0, detail: "Minder sets en lichter gewicht om te herstellen." }
  ];

  /* Vier vaste dagen passen niet volledig om de dag in zeven dagen: dag 4 en dag 1
     liggen altijd naast elkaar. Daarom is training 4 in elk schema de lichtste. */
  var schedules = {
    "mon-wed-fri-sun": { label: "Maandag · woensdag · vrijdag · zondag", days: ["Maandag", "Woensdag", "Vrijdag", "Zondag"] },
    "tue-thu-sat-mon": { label: "Dinsdag · donderdag · zaterdag · maandag", days: ["Dinsdag", "Donderdag", "Zaterdag", "Maandag"] },
    "wed-fri-sun-tue": { label: "Woensdag · vrijdag · zondag · dinsdag", days: ["Woensdag", "Vrijdag", "Zondag", "Dinsdag"] },
    "thu-sat-mon-wed": { label: "Donderdag · zaterdag · maandag · woensdag", days: ["Donderdag", "Zaterdag", "Maandag", "Woensdag"] }
  };
  var DEFAULT_SCHEDULE = "mon-wed-fri-sun";
  var legacySchedules = { "mon-wed-sat": "mon-wed-fri-sun", "tue-thu-sat": "tue-thu-sat-mon", "mon-thu-sun": "mon-wed-fri-sun" };

  /* Goblet squats blijven bewust op 12 kg: het knieprofiel in de app staat alleen
     lichte squatbelasting toe. pace = seconden per herhaling; sides = 2 wanneer de set per kant wordt gedaan. */
  var workouts = [
    {
      id: "kb-full-a", order: 1, title: "Full body A · basis", rpe: "RPE 6–7",
      description: "Heupen, benen, rug en schouders in vijf grote kettlebelloefeningen.",
      moves: [
        { name: "Kettlebell deadlift", reps: [8, 12], pace: 3.5, kg: [16, 20, 20], cue: "Heupen naar achteren, rug lang; de knieën buigen maar licht." },
        { name: "Clean en press", reps: [6, 8], sides: 2, pace: 3.5, kg: [12, 12, 16], cue: "Breng de kettlebell dicht langs je lichaam naar je schouder en druk hem uit." },
        { name: "Goblet box squat", reps: [8, 10], pace: 3.5, kg: [12, 12, 12], cue: "Zak naar een bankje tot een pijnvrije diepte; knieën volgen de tenen." },
        { name: "Deadlift naar row", reps: [8, 10], pace: 4.5, kg: [12, 16, 20], cue: "Scharnier naar voren, trek de kettlebell naar je buik en sta weer op." },
        { name: "Kettlebell swing", reps: [10, 15], pace: 1.8, kg: [12, 16, 16], cue: "De kracht komt uit je heupen, niet uit je knieën of armen." }
      ]
    },
    {
      id: "kb-full-b", order: 2, title: "Full body B · swings en romp", rpe: "RPE 6–7",
      description: "Swings voor je conditie, aangevuld met drukken en dragen.",
      moves: [
        { name: "Kettlebell swing", reps: [12, 15], pace: 1.8, kg: [12, 16, 16], cue: "Korte, krachtige heupstrekking; stop de set zodra de vorm wegzakt." },
        { name: "Goblet box squat met press", reps: [6, 8], pace: 5, kg: [12, 12, 12], cue: "Sta op van het bankje en druk de kettlebell met twee handen boven je hoofd." },
        { name: "Deadlift naar row", reps: [8, 10], pace: 4.5, kg: [12, 16, 20], cue: "Houd je rug lang en je romp stil tijdens het trekken." },
        { name: "Glute bridge met floor press", reps: [6, 8], sides: 2, pace: 3.5, kg: [12, 16, 16], cue: "Houd je heupen hoog terwijl je de kettlebell met één arm uitdrukt." },
        { name: "Suitcase carry", seconds: [20, 30], sides: 2, kg: [16, 16, 20], cue: "Loop rechtop met de kettlebell in één hand; niet opzij hangen." }
      ]
    },
    {
      id: "kb-full-c", order: 3, title: "Full body C · controle en kracht", rpe: "RPE 6–7",
      description: "Eén kant tegelijk, met extra aandacht voor romp en heupstabiliteit.",
      moves: [
        { name: "B-stance deadlift", reps: [6, 8], sides: 2, pace: 3.5, kg: [12, 16, 16], cue: "Zet één voet iets naar achteren als steun; het voorste been doet het werk." },
        { name: "Half get-up", reps: [3, 4], sides: 2, pace: 7, kg: [12, 12, 16], cue: "Van liggen via je elleboog naar zitten op je hand; je hoeft niet te knielen." },
        { name: "Kettlebell swing", reps: [12, 15], pace: 1.8, kg: [12, 16, 16], cue: "Vang de kettlebell op met je heupen, niet met je knieën." },
        { name: "Goblet box squat", reps: [8, 10], pace: 3.5, kg: [12, 12, 12], cue: "Rustig zakken, het bankje licht raken en via je hele voet opstaan." },
        { name: "Glute bridge met pullover", reps: [8, 10], pace: 4.5, kg: [12, 12, 16], cue: "Houd je heupen hoog en beweeg de kettlebell gecontroleerd achter je hoofd en terug." }
      ]
    },
    {
      id: "kb-full-d", order: 4, title: "Full body D · lichte flow", rpe: "RPE 4–5",
      description: "Lichter en vloeiend, zodat je de dag erna weer met training A kunt starten.",
      moves: [
        { name: "Deadlift-clean-press", reps: [4, 5], sides: 2, pace: 6, kg: [12, 12, 12], cue: "Koppel de drie bewegingen rustig aan elkaar; één vloeiende herhaling per keer." },
        { name: "Goblet box squat met halo", reps: [6, 8], pace: 6, kg: [12, 12, 12], cue: "Sta op en maak bovenaan één rustige cirkel rond je hoofd; wissel van richting." },
        { name: "Suitcase deadlift", reps: [6, 8], sides: 2, pace: 3.5, kg: [12, 16, 16], cue: "Kettlebell naast je voet; houd je schouders recht terwijl je opstaat." },
        { name: "Kettlebell swing", reps: [8, 10], pace: 1.8, kg: [12, 12, 12], cue: "Ontspannen tempo; je moet kunnen blijven praten." },
        { name: "Glute bridge met pullover", reps: [8, 10], pace: 4.5, kg: [12, 12, 12], cue: "Adem uit terwijl je de kettlebell terugbrengt boven je borst." }
      ]
    }
  ];

  var alternatives = {
    "Kettlebell deadlift": ["Suitcase deadlift", "Glute bridge met pullover"],
    "Clean en press": ["Deadlift naar row", "Glute bridge met floor press"],
    "Goblet box squat": ["Kettlebell deadlift", "Glute bridge met pullover"],
    "Deadlift naar row": ["Suitcase deadlift", "Glute bridge met pullover"],
    "Kettlebell swing": ["Kettlebell deadlift", "Suitcase deadlift"],
    "Goblet box squat met press": ["Clean en press", "Glute bridge met floor press"],
    "Glute bridge met floor press": ["Clean en press", "Glute bridge met pullover"],
    "Suitcase carry": ["Suitcase deadlift", "Half get-up"],
    "B-stance deadlift": ["Kettlebell deadlift", "Suitcase deadlift"],
    "Half get-up": ["Glute bridge met floor press", "Glute bridge met pullover"],
    "Glute bridge met pullover": ["Glute bridge met floor press", "Kettlebell deadlift"],
    "Deadlift-clean-press": ["Clean en press", "Deadlift naar row"],
    "Goblet box squat met halo": ["Deadlift naar row", "Kettlebell deadlift"],
    "Suitcase deadlift": ["Kettlebell deadlift", "Glute bridge met pullover"]
  };

  var guides = {
    "Kettlebell deadlift": { zoek: "kettlebell deadlift techniek", stappen: ["Zet de kettlebell tussen je voeten, voeten op heupbreedte.", "Duw je heupen naar achteren en houd je rug lang; pak het handvat met twee handen.", "Sta op door je heupen naar voren te duwen.", "Zet de kettlebell via dezelfde weg gecontroleerd terug."], let_op: "Dit is een heupbeweging, geen squat: hoe minder je knieën buigen, hoe rustiger het voor je knie is." },
    "Clean en press": { zoek: "kettlebell clean and press techniek", stappen: ["Begin als bij een deadlift, met één hand aan de kettlebell.", "Strek je heupen en leid de kettlebell dicht langs je lichaam naar je schouder.", "Laat hem rustig tegen je onderarm landen en houd je pols recht.", "Span buik en billen aan, druk uit boven je hoofd en laat gecontroleerd zakken."], let_op: "Slaat de kettlebell tegen je onderarm? Houd hem dichter bij je lichaam en oefen eerst alleen de clean." },
    "Goblet box squat": { zoek: "kettlebell goblet box squat techniek", stappen: ["Houd de kettlebell met twee handen tegen je borst en ga voor een bankje staan.", "Zak rustig naar achteren tot je het bankje licht raakt.", "Sta op via je hele voet; je knieën volgen je tenen."], let_op: "Het bankje bepaalt je veilige diepte. Kies een hogere zitting als je knie dat prettiger vindt." },
    "Deadlift naar row": { zoek: "kettlebell deadlift to row techniek", stappen: ["Pak de kettlebell met twee handen en sta op zoals bij een deadlift.", "Duw je heupen weer naar achteren tot je romp schuin naar voren staat.", "Trek de kettlebell naar je onderbuik en laat hem rustig zakken.", "Sta op en begin opnieuw."], let_op: "Voel je dit vooral in je onderrug? Kantel minder ver voorover of neem een lichtere kettlebell." },
    "Kettlebell swing": { zoek: "kettlebell swing techniek beginners", stappen: ["Zet de kettlebell iets voor je en duw je heupen naar achteren.", "Zwaai hem tussen je bovenbenen door en strek je heupen krachtig.", "Laat hem tot borsthoogte zweven; je armen sturen alleen.", "Vang hem op met je heupen en houd je hakken op de vloer."], let_op: "Geen sprong en geen diepe kniebuiging. Reageert je knie of onderrug, kies dan de deadlift." },
    "Goblet box squat met press": { zoek: "kettlebell goblet squat to press techniek", stappen: ["Houd de kettlebell tegen je borst en zak naar het bankje.", "Sta op en kom eerst helemaal rechtop.", "Druk de kettlebell met twee handen boven je hoofd en breng hem terug naar je borst."], let_op: "Maak er twee losse bewegingen van: eerst staan, dan drukken. Zo gebruik je geen vaart uit je knieën." },
    "Glute bridge met floor press": { zoek: "kettlebell glute bridge floor press techniek", stappen: ["Lig op je rug met gebogen knieën en houd de kettlebell in één hand boven je borst.", "Duw je heupen omhoog en houd ze daar.", "Laat je bovenarm rustig naar de vloer zakken en druk weer uit.", "Maak alle herhalingen af en wissel van arm."], let_op: "Pak de kettlebell met twee handen op en leg hem met twee handen weer weg." },
    "Suitcase carry": { zoek: "kettlebell suitcase carry techniek", stappen: ["Til de kettlebell op alsof het een koffer is.", "Loop rustig heen en weer met je schouders op gelijke hoogte.", "Wissel van hand als de tijd om is."], let_op: "Heb je weinig ruimte? Blijf dan rechtop staan met de kettlebell naast je." },
    "B-stance deadlift": { zoek: "kettlebell b-stance deadlift techniek", stappen: ["Zet één voet een halve voetlengte naar achteren en steun op de tenen.", "Houd het meeste gewicht op je voorste been.", "Duw je heupen naar achteren met een lange rug en sta weer op.", "Maak alle herhalingen af en wissel van been."], let_op: "Houd je voorste knie licht gebogen en stil. Wiebelt die, ga dan terug naar de gewone deadlift." },
    "Half get-up": { zoek: "kettlebell half turkish get up techniek", stappen: ["Lig op je rug en druk de kettlebell met één arm boven je schouder; zet de voet aan die kant plat neer.", "Rol naar je andere elleboog en kijk naar de kettlebell.", "Kom door tot je op je hand steunt en rechtop zit.", "Ga via dezelfde weg langzaam terug."], let_op: "Oefen de beweging eerst een paar keer zonder gewicht en houd je arm de hele tijd gestrekt." },
    "Glute bridge met pullover": { zoek: "kettlebell glute bridge pullover techniek", stappen: ["Lig op je rug, houd de kettlebell met twee handen boven je borst en duw je heupen omhoog.", "Breng de kettlebell met licht gebogen armen langzaam achter je hoofd.", "Stop zodra je onderrug hol wil trekken en breng hem terug boven je borst."], let_op: "Houd de beweging klein als je schouders stijf zijn." },
    "Deadlift-clean-press": { zoek: "kettlebell deadlift clean press flow", stappen: ["Doe één deadlift met één hand.", "Breng de kettlebell bij de volgende beweging naar je schouder.", "Druk hem uit boven je hoofd en laat hem in dezelfde stappen zakken.", "Dat is één herhaling; wissel na de set van kant."], let_op: "Neem tussen de bewegingen gerust een ademhaling pauze. Vloeiend is belangrijker dan snel." },
    "Goblet box squat met halo": { zoek: "kettlebell goblet squat halo techniek", stappen: ["Houd de kettlebell tegen je borst, zak naar het bankje en sta op.", "Maak rechtop staand één rustige cirkel rond je hoofd.", "Wissel bij elke herhaling van richting."], let_op: "Houd je ribben laag en je romp stil tijdens de cirkel." },
    "Suitcase deadlift": { zoek: "kettlebell suitcase deadlift techniek", stappen: ["Zet de kettlebell naast één voet.", "Duw je heupen naar achteren en pak hem met één hand.", "Sta recht op zonder opzij te leunen en zet hem gecontroleerd terug."], let_op: "Zet de kettlebell op een verhoging als je er anders diep voor door je knieën moet." },
    "Warming-up": { zoek: "kettlebell warming up full body", stappen: ["Marcheer een minuut op de plaats.", "Maak vijf rustige halo's per richting met 12 kg.", "Doe tien lichte deadlifts met 12 kg."], let_op: "Een warme knie beweegt soepeler: sla dit niet over." },
    "Cooling-down": { zoek: "cooling down na kettlebell training", stappen: ["Loop rustig rond tot je ademhaling zakt.", "Maak een paar ontspannen heupcirkels en schud je armen los."], let_op: "" }
  };

  /* Oudere records bewaren logs op positie, zonder oefeningnamen. De titel vertelt
     uit welk programma ze komen, zodat oude gewichten hun eigen naam houden. */
  var legacyNames = {
    "Kracht A + fietsen": ["Rustig fietsen", "Squat naar bankje", "Chest press", "Seated row", "Hip thrust", "Hamstring curl", "Staande kuitheffing", "Plank", "Rustig uitfietsen"],
    "Kracht A · kettlebell": ["Warming-up", "Kettlebell deadlift", "Opdrukken (verhoogd of op de vloer)", "Eenarmige kettlebell row", "Glute bridge met kettlebell", "Staande kuitheffing", "Suitcase carry", "Plank", "Cooling-down"],
    "Conditie + circuit": ["Warming-up", "Conditie-intervallen", "Circuit", "Incline push-up", "Box squat", "Burpee-variant", "Glute bridge", "Plank", "Cooling-down"],
    "Kracht B + roeien": ["Rustig roeien", "Cable pull-through", "Lat pulldown", "Incline chest press", "Leg press", "Balans met lichte steun", "Cable row", "Dead bug", "Crosstrainer of roeier"],
    "Kracht B · kettlebell & romp": ["Warming-up", "Kettlebell swing", "Voorovergebogen kettlebell row", "Vloer-drukken met kettlebell", "Goblet box squat", "Balans met lichte steun", "Kettlebell halo", "Dead bug", "Cooling-down"],
    "Rustige duurtraining": ["Warming-up", "Fiets of crosstrainer", "Mobiliteit"],
    "Rustige beweegdag": ["Warming-up", "Wandelen in rustig tempo", "Mobiliteit"]
  };
  var LEGACY_CORE_IDS = ["strength-a", "conditioning", "strength-b"];

  function planForWeek(week, recover) {
    var phase = phases.find(function (item) { return week >= item.min && week <= item.max; }) || phases[0];
    var plan = Object.assign({}, phase);
    if (recover) {
      plan.sets = 2;
      plan.level = 0;
      plan.label += " · herstelstand";
    }
    return plan;
  }

  function prescription(move, sets) {
    var range = move.seconds || move.reps;
    return sets + " × " + range[0] + "–" + range[1] + (move.seconds ? " sec" : "") + (move.sides === 2 ? " per kant" : "");
  }

  function exercisesFor(workout, plan) {
    return [["Warming-up", WARMUP_MINUTES + " min", "Marcheer, maak rustige halo's en doe lichte deadlifts met 12 kg."]]
      .concat(workout.moves.map(function (move) {
        return [move.name, prescription(move, plan.sets), "Richtgewicht " + move.kg[plan.level] + " kg. " + move.cue];
      }))
      .concat([["Cooling-down", COOLDOWN_MINUTES + " min", "Loop rustig rond en laat je ademhaling zakken."]]);
  }

  function topOfRange(text) {
    var match = /× \d+–(\d+)/.exec(String(text));
    return match ? Number(match[1]) : 0;
  }

  /* Rekent met de bovenkant van de herhalingsrange, dus eerder te ruim dan te krap. */
  function estimateMinutes(workout, plan) {
    var seconds = workout.moves.reduce(function (sum, move) {
      var perSide = move.seconds ? move.seconds[1] : move.reps[1] * move.pace;
      return sum + plan.sets * (perSide * (move.sides || 1) + REST_SECONDS) + CHANGEOVER_SECONDS;
    }, 0);
    return Math.round(WARMUP_MINUTES + COOLDOWN_MINUTES + seconds / 60);
  }

  function legacyExerciseNames(title) {
    return Object.prototype.hasOwnProperty.call(legacyNames, title) ? legacyNames[title].slice() : [];
  }

  return {
    VERSION: VERSION,
    REST_SECONDS: REST_SECONDS,
    DEFAULT_SCHEDULE: DEFAULT_SCHEDULE,
    LEGACY_CORE_IDS: LEGACY_CORE_IDS,
    schedules: schedules,
    legacySchedules: legacySchedules,
    workouts: workouts,
    alternatives: alternatives,
    guides: guides,
    planForWeek: planForWeek,
    exercisesFor: exercisesFor,
    topOfRange: topOfRange,
    estimateMinutes: estimateMinutes,
    legacyExerciseNames: legacyExerciseNames
  };
});
