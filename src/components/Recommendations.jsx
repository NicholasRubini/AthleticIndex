import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getRecommendations, getMetricStatus } from '../utils/calculations';
import ReferenceValues from './ReferenceValues';

const Recommendations = ({ scores, advancedMode }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('recommendations');

  const recommendations = getRecommendations(scores, advancedMode);

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'maintainBalance':
        return '⚖️';
      case 'improvePower':
        return '💪';
      case 'improveEndurance':
        return '🏃';
      case 'improveStrength':
        return '🏋️';
      case 'improveSpeed':
        return '⚡';
      default:
        return '📋';
    }
  };

  return (
    <section className="recommendations-section">
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'recommendations' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommendations')}
        >
          {t('recommendations')}
        </button>
        <button
          className={`tab ${activeTab === 'reference' ? 'active' : ''}`}
          onClick={() => setActiveTab('reference')}
        >
          {t('referenceValues')}
        </button>
      </div>

      {activeTab === 'recommendations' ? (
        <div className="recommendations-content">
          {recommendations.map((rec, index) => (
            <div key={index} className={`recommendation-card ${rec.status || ''}`}>
              <div className="rec-header">
                <span className="rec-icon">{getRecommendationIcon(rec.type)}</span>
                <h4 className="rec-title">{t(rec.type)}</h4>
              </div>

              {rec.status === 'excellent' ? (
                <p className="rec-note positive">{t('excellentNote')}</p>
              ) : rec.status === 'inAverage' ? (
                <p className="rec-note neutral">{t('averageNote')}</p>
              ) : null}

              <ul className="rec-exercises">
                {t(rec.exercises, { returnObjects: true }).map((exercise, i) => (
                  <li key={i} className="exercise-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                    {exercise}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <ReferenceValues advancedMode={advancedMode} />
      )}
    </section>
  );
};

export default Recommendations;
