import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import HelpModal from './HelpModal';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [showHelp, setShowHelp] = useState(false);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem('athleticAnalyzerLang', lang);
  };

  return (
    <header className="header">
      <div className="header-controls">
        <button
          className="help-button"
          onClick={() => setShowHelp(true)}
          aria-label={t('help')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          {t('help')}
        </button>

        <div className="language-selector">
          <label htmlFor="language-select" className="sr-only">
            {t('language')}
          </label>
          <select
            id="language-select"
            value={i18n.language}
            onChange={handleLanguageChange}
            aria-label={t('language')}
          >
            <option value="it">Italiano</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      <div className="header-content">
        <h1 className="title">{t('title')}</h1>
        <p className="subtitle">{t('subtitle')}</p>
      </div>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </header>
  );
};

export default Header;
