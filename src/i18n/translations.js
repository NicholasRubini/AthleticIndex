export const translations = {
  it: {
    translation: {
      // Header
      title: "Analizzatore di Prestazioni Atletiche",
      subtitle: "Analizza il tuo profilo atletico e ricevi raccomandazioni personalizzate per migliorare le tue prestazioni",
      help: "Aiuto",
      language: "Lingua",

      // Help modal
      helpTitle: "Guida all'utilizzo",
      helpSlide1Title: "Introduzione",
      helpSlide1Content: "Questa applicazione analizza il tuo profilo atletico basandosi su metriche scientifiche di potenza, resistenza, forza e velocità. Inserisci i tuoi dati per ricevere un punteggio complessivo, un profilo dettagliato e raccomandazioni di allenamento personalizzate.",
      helpSlide2Title: "Metriche Base",
      helpSlide2Content: "L'altezza del Counter Movement Jump (CMJ) misura la potenza esplosiva delle gambe. Il VO₂max rappresenta la capacità aerobica massima, ovvero quanto ossigeno il tuo corpo può utilizzare durante l'esercizio intenso. Insieme, queste metriche definiscono il rapporto tra potenza e resistenza.",
      helpSlide3Title: "Metriche Avanzate",
      helpSlide3Content: "La Forza Relativa allo Squat (1RM diviso per il peso corporeo) indica la forza massima delle gambe in rapporto al tuo peso. L'Indice di Forza Reattiva (RSI) misura la capacità di generare forza rapidamente, fondamentale per esplosività e reattività.",
      helpSlide4Title: "Interpretazione dei Risultati",
      helpSlide4Content: "Il grafico radar mostra il tuo profilo su 4 assi. Il tipo di atleta indica se sei orientato alla resistenza, alla potenza o equilibrato. Il punteggio totale (0-100) riassume le tue capacità complessive, confrontate con atleti di diverso livello.",
      helpSlide5Title: "Consigli per Misurazioni Accurate",
      helpSlide5Content: "Esegui i test sempre nelle stesse condizioni (orario, riposo, alimentazione). Ripeti le misurazioni ogni 4-6 settimane per monitorare i progressi. Per il CMJ usa una pedana di salto o un'app affidabile. Per il VO₂max, considera un test in laboratorio o una stima validata.",
      previous: "Precedente",
      next: "Successivo",
      close: "Chiudi",

      // Input section
      inputSection: "Inserisci i tuoi dati",
      cmjLabel: "Altezza CMJ (cm)",
      cmjDescription: "Counter Movement Jump - misura la potenza esplosiva",
      vo2maxLabel: "VO₂max (ml/kg/min)",
      vo2maxDescription: "Consumo massimo di ossigeno - misura la capacità aerobica",
      ageLabel: "Età",
      sexLabel: "Sesso",
      male: "Maschio",
      female: "Femmina",
      advancedMode: "Modalità Avanzata",
      squatLabel: "Forza Relativa Squat (×BW)",
      squatDescription: "1RM Squat diviso per peso corporeo",
      rsiLabel: "Valore RSI",
      rsiDescription: "Indice di Forza Reattiva",

      // Reference labels
      untrained: "Non allenato",
      trained: "Allenato",
      elite: "Elite",
      beginner: "Principiante",
      intermediate: "Intermedio",
      poor: "Scarso",
      average: "Medio",
      excellent: "Eccellente",

      // Results section
      resultsSection: "Risultati",
      basicResults: "Rapporto Potenza/Resistenza",
      powerEnduranceRatio: "Rapporto Potenza/Resistenza",
      enduranceOriented: "Orientato alla Resistenza",
      balanced: "Bilanciato",
      powerOriented: "Orientato alla Potenza",
      balancedDescription: "Hai un buon equilibrio tra potenza esplosiva e capacità di resistenza",
      enduranceDescription: "Il tuo profilo mostra una maggiore capacità aerobica rispetto alla potenza esplosiva",
      powerDescription: "Il tuo profilo mostra una maggiore potenza esplosiva rispetto alla capacità aerobica",

      // Advanced results
      advancedResults: "Profilo Atleta Avanzato",
      athleteProfile: "Profilo Atleta",
      athleteType: "Tipo di Atleta",
      overallScore: "Punteggio Totale",
      performanceLevel: "Livello Prestazione",
      levelBeginner: "Principiante",
      levelAmateur: "Amatoriale",
      levelTrained: "Allenato",
      levelElite: "Elite",

      // Radar chart
      power: "Potenza",
      endurance: "Resistenza",
      strength: "Forza",
      speed: "Velocità",
      yourProfile: "Il tuo profilo",
      advancedZone: "Zona Avanzata",
      eliteZone: "Zona Elite",

      // Metric cards
      metricScore: "Punteggio",
      toImprove: "Da migliorare",
      inAverage: "Nella media",
      ageAdjustment: "Fattore età/sesso",

      // Recommendations
      recommendations: "Raccomandazioni",
      referenceValues: "Valori di Riferimento",
      maintainBalance: "Mantieni l'Equilibrio",
      improvePower: "Migliora la Potenza",
      improveEndurance: "Migliora la Resistenza",
      improveStrength: "Migliora la Forza",
      improveSpeed: "Migliora la Velocità",

      // Exercise recommendations
      recBalanced: [
        "Allenamento complesso con pesi e pliometria",
        "Circuit training con intensità variabile",
        "Corsa costante combinata con sprint",
        "Allenamento con resistenza moderata (6-10 ripetizioni)",
        "Allenamento specifico per lo sport praticato"
      ],
      recPower: [
        "HIIT (High Intensity Interval Training)",
        "Sprint training su brevi distanze",
        "Esercizi pliometrici (box jumps, depth jumps)",
        "Allenamento esplosivo con sovraccarichi",
        "Circuit training ad alta intensità"
      ],
      recEndurance: [
        "Corsa continua a ritmo moderato (zona 2)",
        "Allenamento a intervalli (interval training)",
        "Cross training (nuoto, ciclismo)",
        "Fartlek training",
        "Allenamento aerobico di lunga durata"
      ],
      recStrength: [
        "Squat pesanti (5×5 o 3×8)",
        "Affondi con bilanciere",
        "Deadlift e varianti",
        "Leg press ad alta intensità",
        "Bulgarian split squat"
      ],
      recSpeed: [
        "Drop jumps da altezze progressive",
        "Pogo jumps e reattività",
        "Sprint con partenza da fermo",
        "Esercizi di pliometria reattiva",
        "Salti con minimo tempo di contatto"
      ],

      excellentNote: "Ottimo lavoro! Continua con il tuo programma attuale.",
      averageNote: "Buon livello. Puoi migliorare ulteriormente con allenamento mirato.",

      // Reference tables
      refCmjTitle: "Altezza CMJ",
      refVo2maxTitle: "VO₂max",
      refSquatTitle: "Forza Relativa Squat",
      refRsiTitle: "Valore RSI",
      maleRef: "Maschi",
      femaleRef: "Femmine",
      untrainedRef: "Non allenato",
      amateurRef: "Amatoriale",
      trainedRef: "Allenato",
      eliteRef: "Elite",
      advancedRef: "Avanzato",
      refNote: "Nota: i valori sono approssimativi e variano in base allo sport, all'età, al metodo di test e a fattori genetici.",

      // Progress tracking
      progressTracking: "Monitoraggio Progressi",
      saveCurrentValues: "Salva Valori Attuali",
      noMeasurements: "Nessuna misurazione salvata. Salva i tuoi progressi per monitorarli nel tempo.",
      measurementSaved: "Misurazione salvata!",
      deleteMeasurement: "Elimina",
      date: "Data",

      // Units
      cm: "cm",
      mlkgmin: "ml/kg/min",
      years: "anni",
      xbw: "×BW",
    }
  },
  en: {
    translation: {
      // Header
      title: "Athletic Performance Analyzer",
      subtitle: "Analyze your athletic profile and receive personalized recommendations to improve your performance",
      help: "Help",
      language: "Language",

      // Help modal
      helpTitle: "User Guide",
      helpSlide1Title: "Introduction",
      helpSlide1Content: "This application analyzes your athletic profile based on scientific metrics of power, endurance, strength, and speed. Enter your data to receive an overall score, a detailed profile, and personalized training recommendations.",
      helpSlide2Title: "Basic Metrics",
      helpSlide2Content: "Counter Movement Jump (CMJ) height measures your legs' explosive power. VO₂max represents your maximum aerobic capacity, i.e., how much oxygen your body can use during intense exercise. Together, these metrics define the ratio between power and endurance.",
      helpSlide3Title: "Advanced Metrics",
      helpSlide3Content: "Relative Squat Strength (1RM divided by body weight) indicates your legs' maximum strength relative to your weight. The Reactive Strength Index (RSI) measures your ability to generate force quickly, essential for explosiveness and reactivity.",
      helpSlide4Title: "Interpreting Results",
      helpSlide4Content: "The radar chart shows your profile on 4 axes. The athlete type indicates whether you are endurance-oriented, power-oriented, or balanced. The total score (0-100) summarizes your overall abilities, compared to athletes of different levels.",
      helpSlide5Title: "Tips for Accurate Measurements",
      helpSlide5Content: "Always perform tests under the same conditions (time of day, rest, nutrition). Repeat measurements every 4-6 weeks to monitor progress. For CMJ, use a jump mat or a reliable app. For VO₂max, consider a laboratory test or validated estimate.",
      previous: "Previous",
      next: "Next",
      close: "Close",

      // Input section
      inputSection: "Enter Your Data",
      cmjLabel: "CMJ Height (cm)",
      cmjDescription: "Counter Movement Jump - measures explosive power",
      vo2maxLabel: "VO₂max (ml/kg/min)",
      vo2maxDescription: "Maximum oxygen consumption - measures aerobic capacity",
      ageLabel: "Age",
      sexLabel: "Sex",
      male: "Male",
      female: "Female",
      advancedMode: "Advanced Mode",
      squatLabel: "Relative Squat Strength (×BW)",
      squatDescription: "1RM Squat divided by body weight",
      rsiLabel: "RSI Value",
      rsiDescription: "Reactive Strength Index",

      // Reference labels
      untrained: "Untrained",
      trained: "Trained",
      elite: "Elite",
      beginner: "Beginner",
      intermediate: "Intermediate",
      poor: "Poor",
      average: "Average",
      excellent: "Excellent",

      // Results section
      resultsSection: "Results",
      basicResults: "Power/Endurance Ratio",
      powerEnduranceRatio: "Power/Endurance Ratio",
      enduranceOriented: "Endurance Oriented",
      balanced: "Balanced",
      powerOriented: "Power Oriented",
      balancedDescription: "You have a good balance between explosive power and endurance capacity",
      enduranceDescription: "Your profile shows greater aerobic capacity compared to explosive power",
      powerDescription: "Your profile shows greater explosive power compared to aerobic capacity",

      // Advanced results
      advancedResults: "Advanced Athlete Profile",
      athleteProfile: "Athlete Profile",
      athleteType: "Athlete Type",
      overallScore: "Overall Score",
      performanceLevel: "Performance Level",
      levelBeginner: "Beginner",
      levelAmateur: "Amateur",
      levelTrained: "Trained",
      levelElite: "Elite",

      // Radar chart
      power: "Power",
      endurance: "Endurance",
      strength: "Strength",
      speed: "Speed",
      yourProfile: "Your Profile",
      advancedZone: "Advanced Zone",
      eliteZone: "Elite Zone",

      // Metric cards
      metricScore: "Score",
      toImprove: "Needs Improvement",
      inAverage: "Average",
      ageAdjustment: "Age/sex factor",

      // Recommendations
      recommendations: "Recommendations",
      referenceValues: "Reference Values",
      maintainBalance: "Maintain Balance",
      improvePower: "Improve Power",
      improveEndurance: "Improve Endurance",
      improveStrength: "Improve Strength",
      improveSpeed: "Improve Speed",

      // Exercise recommendations
      recBalanced: [
        "Complex training with weights and plyometrics",
        "Circuit training with variable intensity",
        "Steady running combined with sprints",
        "Moderate resistance training (6-10 reps)",
        "Sport-specific training"
      ],
      recPower: [
        "HIIT (High Intensity Interval Training)",
        "Short distance sprint training",
        "Plyometric exercises (box jumps, depth jumps)",
        "Explosive training with overload",
        "High intensity circuit training"
      ],
      recEndurance: [
        "Continuous running at moderate pace (zone 2)",
        "Interval training",
        "Cross training (swimming, cycling)",
        "Fartlek training",
        "Long duration aerobic training"
      ],
      recStrength: [
        "Heavy squats (5×5 or 3×8)",
        "Barbell lunges",
        "Deadlift and variations",
        "High intensity leg press",
        "Bulgarian split squat"
      ],
      recSpeed: [
        "Drop jumps from progressive heights",
        "Pogo jumps and reactivity drills",
        "Standing start sprints",
        "Reactive plyometric exercises",
        "Jumps with minimal ground contact time"
      ],

      excellentNote: "Great job! Continue with your current program.",
      averageNote: "Good level. You can improve further with targeted training.",

      // Reference tables
      refCmjTitle: "CMJ Height",
      refVo2maxTitle: "VO₂max",
      refSquatTitle: "Relative Squat Strength",
      refRsiTitle: "RSI Value",
      maleRef: "Males",
      femaleRef: "Females",
      untrainedRef: "Untrained",
      amateurRef: "Amateur",
      trainedRef: "Trained",
      eliteRef: "Elite",
      advancedRef: "Advanced",
      refNote: "Note: values are approximate and vary based on sport, age, testing method, and genetic factors.",

      // Progress tracking
      progressTracking: "Progress Tracking",
      saveCurrentValues: "Save Current Values",
      noMeasurements: "No saved measurements. Save your progress to track it over time.",
      measurementSaved: "Measurement saved!",
      deleteMeasurement: "Delete",
      date: "Date",

      // Units
      cm: "cm",
      mlkgmin: "ml/kg/min",
      years: "years",
      xbw: "×BW",
    }
  }
};
