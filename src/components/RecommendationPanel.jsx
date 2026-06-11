import React from 'react';
import { FiTrendingUp, FiAlertCircle, FiCheckSquare } from 'react-icons/fi';

const RecommendationPanel = ({ recommendations = [] }) => {
  const getImpactBadge = (impact) => {
    switch (impact) {
      case 'high':
        return <span className="badge bg-danger-subtle text-danger border border-danger border-opacity-20 px-2 py-1 text-xs">Impacto Alto (+10%+)</span>;
      case 'medium':
        return <span className="badge bg-warning-subtle text-warning border border-warning border-opacity-20 px-2 py-1 text-xs">Impacto Medio</span>;
      default:
        return <span className="badge bg-success-subtle text-success border border-success border-opacity-20 px-2 py-1 text-xs">Cumplido</span>;
    }
  };

  return (
    <div className="glass-card p-4 h-100 d-flex flex-column">
      <div className="d-flex align-items-center mb-3">
        <FiTrendingUp className="text-primary me-2" size={24} />
        <h5 className="mb-0 fw-bold card-title">Sugerencias del Match</h5>
      </div>

      <div className="d-flex flex-column gap-3 overflow-y-auto flex-grow-1" style={{ maxHeight: '350px' }}>
        {recommendations.length > 0 ? (
          recommendations.map((rec) => {
            const isHigh = rec.impact === 'high';
            const isLow = rec.impact === 'low';
            
            return (
              <div 
                key={rec.id} 
                className={`p-3 rounded-3 border d-flex gap-3 align-items-start ${
                  isLow ? 'bg-success bg-opacity-5 border-success border-opacity-20' : ''
                }`}
                style={!isLow ? { backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' } : {}}
              >
                <div className="mt-1 flex-shrink-0">
                  {isLow ? (
                    <FiCheckSquare className="text-success" size={20} />
                  ) : (
                    <FiAlertCircle className={isHigh ? 'text-danger' : 'text-warning'} size={20} />
                  )}
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-1 flex-wrap gap-1">
                    <span className="fw-semibold text-xs capitalize-first" style={{ color: 'var(--text-secondary)' }}>
                      {rec.type === 'technology' ? 'Tecnología' : rec.type === 'skill' ? 'Habilidad Core' : 'Experiencia'}
                    </span>
                    {getImpactBadge(rec.impact)}
                  </div>
                  <p className="small mb-0" style={{ color: 'var(--text-primary)' }}>{rec.text}</p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-5">
            <p className="mb-0" style={{ color: 'var(--text-muted)' }}>No hay recomendaciones disponibles. Realiza un análisis para ver sugerencias.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationPanel;
