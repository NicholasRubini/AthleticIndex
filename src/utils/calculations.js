// Reference values for normalization
const REFERENCE_VALUES = {
  cmj: {
    male: { min: 20, untrained: 30, amateur: 40, trained: 50, elite: 60 },
    female: { min: 15, untrained: 25, amateur: 35, trained: 45, elite: 55 }
  },
  vo2max: {
    male: { min: 30, untrained: 40, amateur: 45, trained: 55, elite: 60 },
    female: { min: 25, untrained: 30, amateur: 35, trained: 45, elite: 55 }
  },
  squat: {
    male: { min: 0.5, untrained: 0.8, amateur: 1.2, trained: 1.8, elite: 2.5 },
    female: { min: 0.3, untrained: 0.6, amateur: 1.0, trained: 1.5, elite: 2.0 }
  },
  rsi: {
    male: { min: 0.5, untrained: 1.0, amateur: 1.5, trained: 2.2, elite: 3.0 },
    female: { min: 0.4, untrained: 0.8, amateur: 1.3, trained: 1.9, elite: 2.6 }
  }
};

// Age adjustment factors (percentage modifier)
const getAgeAdjustment = (age, metric) => {
  // Peak performance age ranges differ by metric
  const peakAges = {
    cmj: { start: 20, end: 28 },
    vo2max: { start: 20, end: 30 },
    squat: { start: 25, end: 35 },
    rsi: { start: 18, end: 26 }
  };

  const peak = peakAges[metric];

  if (age >= peak.start && age <= peak.end) {
    return 1.0; // No adjustment during peak years
  } else if (age < peak.start) {
    // Younger than peak
    const yearsBefore = peak.start - age;
    return Math.max(0.8, 1 - (yearsBefore * 0.02));
  } else {
    // Older than peak
    const yearsAfter = age - peak.end;
    return Math.max(0.7, 1 - (yearsAfter * 0.015));
  }
};

// Normalize a value to 0-100 scale based on reference values
export const normalizeMetric = (value, metric, sex, age = null) => {
  const refs = REFERENCE_VALUES[metric][sex];
  const range = refs.elite - refs.min;

  let normalized = ((value - refs.min) / range) * 100;
  normalized = Math.max(0, Math.min(100, normalized));

  // Apply age adjustment if provided
  if (age !== null) {
    const adjustment = getAgeAdjustment(age, metric);
    // Age adjustment boosts score for older/younger athletes
    normalized = normalized / adjustment;
    normalized = Math.min(100, normalized);
  }

  return Math.round(normalized * 10) / 10;
};

// Get raw normalized score without age adjustment (for display)
export const getRawScore = (value, metric, sex) => {
  const refs = REFERENCE_VALUES[metric][sex];
  const range = refs.elite - refs.min;

  let normalized = ((value - refs.min) / range) * 100;
  normalized = Math.max(0, Math.min(100, normalized));

  return Math.round(normalized * 10) / 10;
};

// Get age adjustment factor for display
export const getAgeAdjustmentFactor = (age, metric) => {
  return Math.round(getAgeAdjustment(age, metric) * 100) / 100;
};

// Calculate power/endurance ratio (0-10 scale)
export const calculatePowerEnduranceRatio = (cmjScore, vo2maxScore) => {
  // Higher CMJ = more power-oriented, higher VO2max = more endurance-oriented
  // Convert both to 0-10 scale
  const powerScore = cmjScore / 10;
  const enduranceScore = vo2maxScore / 10;

  // Calculate ratio: 5 is balanced, 0 is pure endurance, 10 is pure power
  const ratio = ((powerScore - enduranceScore) / 2) + 5;

  return Math.max(0, Math.min(10, Math.round(ratio * 10) / 10));
};

// Determine athlete category based on ratio
export const getAthleteCategory = (ratio) => {
  if (ratio < 4) return 'enduranceOriented';
  if (ratio > 6) return 'powerOriented';
  return 'balanced';
};

// Calculate overall score (average of all metrics)
export const calculateOverallScore = (scores) => {
  const validScores = Object.values(scores).filter(s => s !== null && s !== undefined);
  if (validScores.length === 0) return 0;

  const sum = validScores.reduce((acc, score) => acc + score, 0);
  return Math.round((sum / validScores.length) * 10) / 10;
};

// Determine performance level based on overall score
export const getPerformanceLevel = (score) => {
  if (score < 40) return 'levelBeginner';
  if (score < 60) return 'levelAmateur';
  if (score < 80) return 'levelTrained';
  return 'levelElite';
};

// Determine athlete type based on all metrics
export const determineAthleteType = (scores) => {
  const { cmj, vo2max, squat, rsi } = scores;

  const power = cmj || 50;
  const endurance = vo2max || 50;
  const strength = squat || 50;
  const speed = rsi || 50;

  const avg = (power + endurance + strength + speed) / 4;
  const threshold = 15; // percentage difference threshold

  // Check for specializations
  const specializations = [];

  if (power > avg * (1 + threshold / 100)) specializations.push('power');
  if (endurance > avg * (1 + threshold / 100)) specializations.push('endurance');
  if (strength > avg * (1 + threshold / 100)) specializations.push('strength');
  if (speed > avg * (1 + threshold / 100)) specializations.push('speed');

  if (specializations.length === 0) {
    // Check if balanced within 10%
    const values = [power, endurance, strength, speed];
    const max = Math.max(...values);
    const min = Math.min(...values);

    if ((max - min) / avg < 0.2) {
      return { type: 'balanced', specializations: [] };
    }
  }

  if (specializations.includes('endurance') && !specializations.includes('power')) {
    return { type: 'enduranceOriented', specializations };
  }

  if (specializations.includes('power') && !specializations.includes('endurance')) {
    return { type: 'powerOriented', specializations };
  }

  return { type: 'balanced', specializations };
};

// Get metric status (needs improvement, average, excellent)
export const getMetricStatus = (score) => {
  if (score < 40) return 'toImprove';
  if (score < 70) return 'inAverage';
  return 'excellent';
};

// Get recommendations based on metrics
export const getRecommendations = (scores, isAdvanced = false) => {
  const recommendations = [];

  if (!isAdvanced) {
    // Basic mode recommendations
    const ratio = calculatePowerEnduranceRatio(scores.cmj || 50, scores.vo2max || 50);
    const category = getAthleteCategory(ratio);

    if (category === 'balanced') {
      recommendations.push({ type: 'maintainBalance', exercises: 'recBalanced' });
    } else if (category === 'powerOriented') {
      recommendations.push({ type: 'improveEndurance', exercises: 'recEndurance' });
    } else {
      recommendations.push({ type: 'improvePower', exercises: 'recPower' });
    }
  } else {
    // Advanced mode recommendations
    const { cmj, vo2max, squat, rsi } = scores;

    // Find weakest metrics
    const metrics = [
      { name: 'cmj', score: cmj, rec: 'improvePower', exercises: 'recPower' },
      { name: 'vo2max', score: vo2max, rec: 'improveEndurance', exercises: 'recEndurance' },
      { name: 'squat', score: squat, rec: 'improveStrength', exercises: 'recStrength' },
      { name: 'rsi', score: rsi, rec: 'improveSpeed', exercises: 'recSpeed' }
    ];

    const sortedMetrics = [...metrics].sort((a, b) => a.score - b.score);

    // Add recommendations for weaker metrics
    sortedMetrics.forEach(metric => {
      if (metric.score < 60) {
        recommendations.push({
          type: metric.rec,
          exercises: metric.exercises,
          status: getMetricStatus(metric.score)
        });
      }
    });

    // If all metrics are good, suggest maintaining balance
    if (recommendations.length === 0) {
      recommendations.push({ type: 'maintainBalance', exercises: 'recBalanced', status: 'excellent' });
    }
  }

  return recommendations;
};

// Reference tables data
export const getReferenceTableData = () => ({
  cmj: {
    male: [
      { level: 'untrainedRef', range: '20-30' },
      { level: 'amateurRef', range: '30-40' },
      { level: 'trainedRef', range: '40-50' },
      { level: 'eliteRef', range: '50-60+' }
    ],
    female: [
      { level: 'untrainedRef', range: '15-25' },
      { level: 'amateurRef', range: '25-35' },
      { level: 'trainedRef', range: '35-45' },
      { level: 'eliteRef', range: '45-55+' }
    ]
  },
  vo2max: {
    male: [
      { level: 'untrainedRef', range: '35-40' },
      { level: 'amateurRef', range: '40-45' },
      { level: 'trainedRef', range: '45-55' },
      { level: 'eliteRef', range: '55-60+' }
    ],
    female: [
      { level: 'untrainedRef', range: '27-30' },
      { level: 'amateurRef', range: '30-35' },
      { level: 'trainedRef', range: '35-45' },
      { level: 'eliteRef', range: '45-55+' }
    ]
  },
  squat: {
    male: [
      { level: 'beginner', range: '<1.0' },
      { level: 'intermediate', range: '1.0-1.6' },
      { level: 'advancedRef', range: '1.6-2.0' },
      { level: 'eliteRef', range: '>2.0' }
    ],
    female: [
      { level: 'beginner', range: '<0.8' },
      { level: 'intermediate', range: '0.8-1.3' },
      { level: 'advancedRef', range: '1.3-1.7' },
      { level: 'eliteRef', range: '>1.7' }
    ]
  },
  rsi: {
    male: [
      { level: 'poor', range: '<1.0' },
      { level: 'average', range: '1.0-2.0' },
      { level: 'advancedRef', range: '2.0-3.0' },
      { level: 'excellent', range: '>3.0' }
    ],
    female: [
      { level: 'poor', range: '<0.8' },
      { level: 'average', range: '0.8-1.7' },
      { level: 'advancedRef', range: '1.7-2.5' },
      { level: 'excellent', range: '>2.5' }
    ]
  }
});
