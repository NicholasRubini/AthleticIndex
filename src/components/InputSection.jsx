import { useTranslation } from 'react-i18next';

const InputSection = ({ values, onChange, advancedMode, onAdvancedToggle }) => {
  const { t } = useTranslation();

  const handleSliderChange = (name, value) => {
    onChange({ ...values, [name]: parseFloat(value) });
  };

  const handleSexChange = (sex) => {
    onChange({ ...values, sex });
  };

  return (
    <section className="input-section" aria-labelledby="input-section-title">
      <h2 id="input-section-title" className="section-title">{t('inputSection')}</h2>

      <div className="input-grid">
        {/* CMJ Input */}
        <div className="input-group">
          <div className="input-header">
            <label htmlFor="cmj-slider" className="input-label">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8c0-3.3-2.7-6-6-6S6 4.7 6 8c0 2 .7 3.6 1.8 4.7L12 21l4.2-8.3C17.3 11.6 18 10 18 8z"/>
              </svg>
              {t('cmjLabel')}
            </label>
            <span className="input-value">{values.cmj} {t('cm')}</span>
          </div>
          <p className="input-description">{t('cmjDescription')}</p>
          <div className="slider-container">
            <input
              type="range"
              id="cmj-slider"
              min="20"
              max="60"
              step="1"
              value={values.cmj}
              onChange={(e) => handleSliderChange('cmj', e.target.value)}
              aria-valuemin="20"
              aria-valuemax="60"
              aria-valuenow={values.cmj}
            />
            <div className="slider-labels">
              <span>{t('untrained')}: 20</span>
              <span>{t('trained')}: 40</span>
              <span>{t('elite')}: 60</span>
            </div>
          </div>
        </div>

        {/* VO2max Input */}
        <div className="input-group">
          <div className="input-header">
            <label htmlFor="vo2max-slider" className="input-label">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              {t('vo2maxLabel')}
            </label>
            <span className="input-value">{values.vo2max} {t('mlkgmin')}</span>
          </div>
          <p className="input-description">{t('vo2maxDescription')}</p>
          <div className="slider-container">
            <input
              type="range"
              id="vo2max-slider"
              min="30"
              max="60"
              step="1"
              value={values.vo2max}
              onChange={(e) => handleSliderChange('vo2max', e.target.value)}
              aria-valuemin="30"
              aria-valuemax="60"
              aria-valuenow={values.vo2max}
            />
            <div className="slider-labels">
              <span>{t('untrained')}: 30</span>
              <span>{t('trained')}: 45</span>
              <span>{t('elite')}: 60</span>
            </div>
          </div>
        </div>

        {/* Age Input */}
        <div className="input-group">
          <div className="input-header">
            <label htmlFor="age-slider" className="input-label">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              {t('ageLabel')}
            </label>
            <span className="input-value">{values.age} {t('years')}</span>
          </div>
          <div className="slider-container">
            <input
              type="range"
              id="age-slider"
              min="15"
              max="60"
              step="1"
              value={values.age}
              onChange={(e) => handleSliderChange('age', e.target.value)}
              aria-valuemin="15"
              aria-valuemax="60"
              aria-valuenow={values.age}
            />
            <div className="slider-labels">
              <span>15</span>
              <span>35</span>
              <span>60</span>
            </div>
          </div>
        </div>

        {/* Sex Selection */}
        <div className="input-group">
          <label className="input-label">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            {t('sexLabel')}
          </label>
          <div className="sex-selector" role="radiogroup" aria-label={t('sexLabel')}>
            <button
              type="button"
              className={`sex-button ${values.sex === 'male' ? 'active' : ''}`}
              onClick={() => handleSexChange('male')}
              role="radio"
              aria-checked={values.sex === 'male'}
            >
              {t('male')}
            </button>
            <button
              type="button"
              className={`sex-button ${values.sex === 'female' ? 'active' : ''}`}
              onClick={() => handleSexChange('female')}
              role="radio"
              aria-checked={values.sex === 'female'}
            >
              {t('female')}
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Mode Toggle */}
      <div className="advanced-toggle">
        <label htmlFor="advanced-toggle" className="toggle-label">
          <span className="toggle-text">{t('advancedMode')}</span>
          <div className="toggle-switch">
            <input
              type="checkbox"
              id="advanced-toggle"
              checked={advancedMode}
              onChange={(e) => onAdvancedToggle(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </div>
        </label>
      </div>

      {/* Advanced Inputs */}
      {advancedMode && (
        <div className="input-grid advanced-inputs">
          {/* Squat Strength Input */}
          <div className="input-group">
            <div className="input-header">
              <label htmlFor="squat-slider" className="input-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6.5 6.5l11 11"/>
                  <path d="M21 21l-4-4"/>
                  <path d="M3 3l4 4"/>
                  <path d="M18.5 5.5L5.5 18.5"/>
                </svg>
                {t('squatLabel')}
              </label>
              <span className="input-value">{values.squat.toFixed(1)} {t('xbw')}</span>
            </div>
            <p className="input-description">{t('squatDescription')}</p>
            <div className="slider-container">
              <input
                type="range"
                id="squat-slider"
                min="0.5"
                max="2.5"
                step="0.1"
                value={values.squat}
                onChange={(e) => handleSliderChange('squat', e.target.value)}
                aria-valuemin="0.5"
                aria-valuemax="2.5"
                aria-valuenow={values.squat}
              />
              <div className="slider-labels">
                <span>{t('beginner')} (0.8×)</span>
                <span>{t('intermediate')} (1.6×)</span>
                <span>{t('elite')} (2.3×)</span>
              </div>
            </div>
          </div>

          {/* RSI Input */}
          <div className="input-group">
            <div className="input-header">
              <label htmlFor="rsi-slider" className="input-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
                {t('rsiLabel')}
              </label>
              <span className="input-value">{values.rsi.toFixed(2)}</span>
            </div>
            <p className="input-description">{t('rsiDescription')}</p>
            <div className="slider-container">
              <input
                type="range"
                id="rsi-slider"
                min="0.5"
                max="3.0"
                step="0.05"
                value={values.rsi}
                onChange={(e) => handleSliderChange('rsi', e.target.value)}
                aria-valuemin="0.5"
                aria-valuemax="3.0"
                aria-valuenow={values.rsi}
              />
              <div className="slider-labels">
                <span>{t('poor')} (0.5)</span>
                <span>{t('average')} (1.75)</span>
                <span>{t('excellent')} (3.0)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default InputSection;
