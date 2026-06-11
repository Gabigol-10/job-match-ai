import React from 'react';
import { motion } from 'framer-motion';
import { useAnalysis } from '../context/AnalysisContext';
import ReportsCenter from '../components/ReportsCenter';
import { FiCheckCircle } from 'react-icons/fi';

const ReportsPage = () => {
  const { currentAnalysis, history, setCurrentAnalysis } = useAnalysis();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="container-fluid p-0 d-flex flex-column gap-4"
    >
      <ReportsCenter currentAnalysis={currentAnalysis} />

      {/* Select active comparison from history list */}
      <div className="glass-card p-4">
        <h5 className="fw-bold mb-3 card-title">Selecciona un análisis del historial para exportar</h5>
        <div className="d-flex flex-column gap-2 overflow-y-auto" style={{ maxHeight: '250px' }}>
          {history.length > 0 ? (
            history.map((item) => {
              const isSelected = currentAnalysis && currentAnalysis.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setCurrentAnalysis(item)}
                  className={`p-3 rounded-3 border d-flex justify-content-between align-items-center cursor-pointer transition-all ${
                    isSelected ? 'border-primary bg-primary bg-opacity-10 text-primary' : ''
                  }`}
                  style={{ 
                    cursor: 'pointer', 
                    transition: 'all 0.2s',
                    ...(!isSelected && { borderColor: 'var(--border-color)', backgroundColor: 'transparent' })
                  }}
                >
                  <div>
                    <h6 className="mb-1 fw-bold">{item.candidateName}</h6>
                    <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>{item.jobTitle} en {item.companyName} • Compatibilidad: <strong>{item.score}%</strong></p>
                  </div>
                  {isSelected && <FiCheckCircle className="text-primary" size={20} />}
                </div>
              );
            })
          ) : (
            <p className="small mb-0 py-3 text-center" style={{ color: 'var(--text-muted)' }}>No hay registros de historial de análisis.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ReportsPage;
