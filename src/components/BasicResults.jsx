import { useTranslation } from 'react-i18next';
import { calculatePowerEnduranceRatio, getAthleteCategory } from '../utils/calculations';

const BasicResults = ({ cmjScore, vo2maxScore }) => {
  const { t } = useTranslation();

  const ratio = calculatePowerEnduranceRatio(cmjScore, vo2maxScore);
  const category = getAthleteCategory(ratio);

  const getBarPosition = () => {
    return `${(ratio / 10) * 100}%`;
  };

  const getCategoryDescription = () => {
    switch (category) {
      case 'enduranceOriented':
        return t('enduranceDescription');
      case 'powerOriented':
        return t('powerDescription');
      default:
        return t('balancedDescription');
    }
  };

  return (
    <div className="basic-results">
      <h3 className="results-title">{t('basicResults')}</h3>

      <div className="ratio-display">
        <div className="ratio-header">
          <span className="ratio-label">{t('powerEnduranceRatio')}</span>
          <span className="ratio-value">{ratio.toFixed(1)}/10</span>
        </div>

        <div className="ratio-bar-container">
          <div className="ratio-bar">
            <div
              className="ratio-indicator"
              style={{ left: getBarPosition() }}
              aria-label={`${t('powerEnduranceRatio')}: ${ratio.toFixed(1)}`}
            >
              <span className="indicator-value">{ratio.toFixed(1)}</span>
            </div>
          </div>
          <div className="ratio-zones">
            <div className="zone endurance-zone">
              <span>{t('enduranceOriented')}</span>
              <span className="zone-range">0-4</span>
            </div>
            <div className="zone balanced-zone">
              <span>{t('balanced')}</span>
              <span className="zone-range">4-6</span>
            </div>
            <div className="zone power-zone">
              <span>{t('powerOriented')}</span>
              <span className="zone-range">6-10</span>
            </div>
          </div>
        </div>

        <div className={`category-badge ${category}`}>
          <span className="category-icon">
            {category === 'enduranceOriented' && '🏃'}
            {category === 'balanced' && '⚖️'}
            {category === 'powerOriented' && '💪'}
          </span>
          <span className="category-name">{t(category)}</span>
        </div>

        <p className="category-description">{getCategoryDescription()}</p>
      </div>
    </div>
  );
};

export default BasicResults;
