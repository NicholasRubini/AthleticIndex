import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const HelpModal = ({ onClose }) => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { title: t('helpSlide1Title'), content: t('helpSlide1Content'), icon: '📊' },
    { title: t('helpSlide2Title'), content: t('helpSlide2Content'), icon: '💪' },
    { title: t('helpSlide3Title'), content: t('helpSlide3Content'), icon: '🎯' },
    { title: t('helpSlide4Title'), content: t('helpSlide4Content'), icon: '📈' },
    { title: t('helpSlide5Title'), content: t('helpSlide5Content'), icon: '✓' },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-title"
      tabIndex={-1}
    >
      <div className="modal-content help-modal">
        <button className="modal-close" onClick={onClose} aria-label={t('close')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <h2 id="help-title" className="modal-title">{t('helpTitle')}</h2>

        <div className="slide-indicator">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="slide-content">
          <div className="slide-icon">{slides[currentSlide].icon}</div>
          <h3 className="slide-title">{slides[currentSlide].title}</h3>
          <p className="slide-text">{slides[currentSlide].content}</p>
        </div>

        <div className="slide-navigation">
          <button
            className="nav-button"
            onClick={prevSlide}
            disabled={currentSlide === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            {t('previous')}
          </button>

          <span className="slide-counter">
            {currentSlide + 1} / {slides.length}
          </span>

          {currentSlide < slides.length - 1 ? (
            <button className="nav-button" onClick={nextSlide}>
              {t('next')}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          ) : (
            <button className="nav-button primary" onClick={onClose}>
              {t('close')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
