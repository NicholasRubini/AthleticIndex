import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n';
import Header from './components/Header';
import InputSection from './components/InputSection';
import BasicResults from './components/BasicResults';
import AdvancedResults from './components/AdvancedResults';
import Recommendations from './components/Recommendations';
import ProgressTracking from './components/ProgressTracking';
import { normalizeMetric } from './utils/calculations';
import './App.css';

function App() {
  const { t } = useTranslation();
  const [advancedMode, setAdvancedMode] = useState(false);
  const [values, setValues] = useState({
    cmj: 35,
    vo2max: 42,
    age: 30,
    sex: 'male',
    squat: 1.2,
    rsi: 1.5
  });

  const scores = useMemo(() => {
    return {
      cmj: normalizeMetric(values.cmj, 'cmj', values.sex, values.age),
      vo2max: normalizeMetric(values.vo2max, 'vo2max', values.sex, values.age),
      squat: normalizeMetric(values.squat, 'squat', values.sex, values.age),
      rsi: normalizeMetric(values.rsi, 'rsi', values.sex, values.age)
    };
  }, [values]);

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <InputSection
          values={values}
          onChange={setValues}
          advancedMode={advancedMode}
          onAdvancedToggle={setAdvancedMode}
        />

        <section className="results-section" aria-labelledby="results-title">
          <h2 id="results-title" className="section-title">{t('resultsSection')}</h2>

          {!advancedMode ? (
            <BasicResults cmjScore={scores.cmj} vo2maxScore={scores.vo2max} />
          ) : (
            <AdvancedResults scores={scores} values={values} />
          )}
        </section>

        <Recommendations scores={scores} advancedMode={advancedMode} />

        <ProgressTracking values={values} advancedMode={advancedMode} />
      </main>

      <footer className="footer">
        <p>Athletic Performance Analyzer</p>
      </footer>
    </div>
  );
}

export default App;
