import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const STORAGE_KEY = 'athleticAnalyzerMeasurements';

const ProgressTracking = ({ values, advancedMode }) => {
  const { t, i18n } = useTranslation();
  const [measurements, setMeasurements] = useState([]);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setMeasurements(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading measurements:', e);
      }
    }
  }, []);

  const saveMeasurement = () => {
    const newMeasurement = {
      id: Date.now(),
      date: new Date().toISOString(),
      values: { ...values },
      advancedMode
    };

    const updated = [...measurements, newMeasurement];
    setMeasurements(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setShowSavedMessage(true);
    setTimeout(() => setShowSavedMessage(false), 2000);
  };

  const deleteMeasurement = (id) => {
    const updated = measurements.filter(m => m.id !== id);
    setMeasurements(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString(i18n.language === 'it' ? 'it-IT' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <section className="progress-section">
      <h3 className="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10"/>
          <line x1="12" y1="20" x2="12" y2="4"/>
          <line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
        {t('progressTracking')}
      </h3>

      <button className="save-button" onClick={saveMeasurement}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
          <polyline points="17 21 17 13 7 13 7 21"/>
          <polyline points="7 3 7 8 15 8"/>
        </svg>
        {t('saveCurrentValues')}
      </button>

      {showSavedMessage && (
        <div className="saved-message">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          {t('measurementSaved')}
        </div>
      )}

      {measurements.length === 0 ? (
        <div className="no-measurements">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="12" y1="18" x2="12" y2="12"/>
            <line x1="9" y1="15" x2="15" y2="15"/>
          </svg>
          <p>{t('noMeasurements')}</p>
        </div>
      ) : (
        <div className="measurements-list">
          {[...measurements].reverse().map((measurement) => (
            <div key={measurement.id} className="measurement-item">
              <div className="measurement-header">
                <span className="measurement-date">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {formatDate(measurement.date)}
                </span>
                <button
                  className="delete-button"
                  onClick={() => deleteMeasurement(measurement.id)}
                  aria-label={t('deleteMeasurement')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
              </div>
              <div className="measurement-values">
                <span className="value-item">
                  <strong>CMJ:</strong> {measurement.values.cmj} cm
                </span>
                <span className="value-item">
                  <strong>VO₂max:</strong> {measurement.values.vo2max} ml/kg/min
                </span>
                {measurement.advancedMode && (
                  <>
                    <span className="value-item">
                      <strong>Squat:</strong> {measurement.values.squat.toFixed(1)}× BW
                    </span>
                    <span className="value-item">
                      <strong>RSI:</strong> {measurement.values.rsi.toFixed(2)}
                    </span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProgressTracking;
