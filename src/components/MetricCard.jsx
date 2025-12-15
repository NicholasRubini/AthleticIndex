import { useTranslation } from 'react-i18next';
import { getMetricStatus, getAgeAdjustmentFactor } from '../utils/calculations';

const MetricCard = ({ metric, value, score, unit, age, sex }) => {
  const { t } = useTranslation();

  const status = getMetricStatus(score);
  const ageAdjustment = getAgeAdjustmentFactor(age, metric);

  const getMetricLabel = () => {
    switch (metric) {
      case 'cmj': return t('cmjLabel');
      case 'vo2max': return t('vo2maxLabel');
      case 'squat': return t('squatLabel');
      case 'rsi': return t('rsiLabel');
      default: return metric;
    }
  };

  const getMetricIcon = () => {
    switch (metric) {
      case 'cmj':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8c0-3.3-2.7-6-6-6S6 4.7 6 8c0 2 .7 3.6 1.8 4.7L12 21l4.2-8.3C17.3 11.6 18 10 18 8z"/>
          </svg>
        );
      case 'vo2max':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          </svg>
        );
      case 'squat':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 6.5l11 11M21 21l-4-4M3 3l4 4M18.5 5.5L5.5 18.5"/>
          </svg>
        );
      case 'rsi':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'toImprove':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        );
      case 'inAverage':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14"/>
          </svg>
        );
      case 'excellent':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const formatValue = () => {
    if (metric === 'squat') return value.toFixed(1);
    if (metric === 'rsi') return value.toFixed(2);
    return value;
  };

  return (
    <div className={`metric-card ${status}`}>
      <div className="metric-header">
        <div className="metric-icon">{getMetricIcon()}</div>
        <div className="metric-info">
          <span className="metric-label">{getMetricLabel()}</span>
          <span className="metric-value">
            {formatValue()} {unit}
          </span>
        </div>
      </div>

      <div className="metric-body">
        <div className="score-display">
          <span className="score-label">{t('metricScore')}</span>
          <span className="score-value">{score.toFixed(1)}/100</span>
        </div>

        <div className="score-bar">
          <div
            className="score-fill"
            style={{ width: `${score}%` }}
          />
        </div>

        <div className="metric-footer">
          <div className={`status-badge ${status}`}>
            {getStatusIcon()}
            <span>{t(status)}</span>
          </div>
          <div className="age-factor">
            <span className="factor-label">{t('ageAdjustment')}:</span>
            <span className="factor-value">{ageAdjustment.toFixed(2)}×</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
