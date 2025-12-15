import { useTranslation } from 'react-i18next';
import RadarChart from './RadarChart';
import MetricCard from './MetricCard';
import {
  calculateOverallScore,
  getPerformanceLevel,
  determineAthleteType,
} from '../utils/calculations';

const AdvancedResults = ({ scores, values }) => {
  const { t } = useTranslation();

  const overallScore = calculateOverallScore(scores);
  const performanceLevel = getPerformanceLevel(overallScore);
  const athleteType = determineAthleteType(scores);

  const getAthleteTypeLabel = () => {
    const { type, specializations } = athleteType;

    if (specializations.length > 0) {
      const specs = specializations.map(s => t(s)).join(', ');
      return `${t(type)} (${specs})`;
    }

    return t(type);
  };

  return (
    <div className="advanced-results">
      <h3 className="results-title">{t('advancedResults')}</h3>

      {/* Radar Chart */}
      <div className="chart-section">
        <RadarChart scores={scores} />
      </div>

      {/* Overall Stats */}
      <div className="overall-stats">
        <div className="stat-card">
          <span className="stat-label">{t('athleteType')}</span>
          <span className="stat-value type">{getAthleteTypeLabel()}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">{t('performanceLevel')}</span>
          <span className={`stat-value level ${performanceLevel}`}>
            {t(performanceLevel)}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">{t('overallScore')}</span>
          <span className="stat-value score">{overallScore.toFixed(1)}/100</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="metric-cards">
        <MetricCard
          metric="cmj"
          value={values.cmj}
          score={scores.cmj}
          unit={t('cm')}
          age={values.age}
          sex={values.sex}
        />
        <MetricCard
          metric="vo2max"
          value={values.vo2max}
          score={scores.vo2max}
          unit={t('mlkgmin')}
          age={values.age}
          sex={values.sex}
        />
        <MetricCard
          metric="squat"
          value={values.squat}
          score={scores.squat}
          unit={t('xbw')}
          age={values.age}
          sex={values.sex}
        />
        <MetricCard
          metric="rsi"
          value={values.rsi}
          score={scores.rsi}
          unit=""
          age={values.age}
          sex={values.sex}
        />
      </div>
    </div>
  );
};

export default AdvancedResults;
