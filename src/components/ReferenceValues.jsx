import { useTranslation } from 'react-i18next';
import { getReferenceTableData } from '../utils/calculations';

const ReferenceValues = ({ advancedMode }) => {
  const { t } = useTranslation();
  const tableData = getReferenceTableData();

  const renderTable = (metric, title, unit = '') => {
    const data = tableData[metric];

    return (
      <div className="reference-table-container">
        <h4 className="table-title">{title} {unit && `(${unit})`}</h4>
        <table className="reference-table">
          <thead>
            <tr>
              <th>{t('performanceLevel')}</th>
              <th>{t('maleRef')}</th>
              <th>{t('femaleRef')}</th>
            </tr>
          </thead>
          <tbody>
            {data.male.map((row, index) => (
              <tr key={index}>
                <td>{t(row.level)}</td>
                <td>{data.male[index].range}</td>
                <td>{data.female[index].range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="reference-values">
      {renderTable('cmj', t('refCmjTitle'), t('cm'))}
      {renderTable('vo2max', t('refVo2maxTitle'), t('mlkgmin'))}

      {advancedMode && (
        <>
          {renderTable('squat', t('refSquatTitle'), t('xbw'))}
          {renderTable('rsi', t('refRsiTitle'), '')}
        </>
      )}

      <p className="reference-note">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        {t('refNote')}
      </p>
    </div>
  );
};

export default ReferenceValues;
