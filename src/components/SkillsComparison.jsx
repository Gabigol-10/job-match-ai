import React from 'react';
import { FiCheckCircle, FiXCircle, FiCpu, FiCompass } from 'react-icons/fi';

const SkillsComparison = ({ matchingTechs = [], missingTechs = [], matchingSkills = [], missingSkills = [] }) => {
  return (
    <div className="glass-card p-4 h-100 d-flex flex-column">
      <h5 className="mb-4 fw-bold card-title">Comparación de Requisitos</h5>

      <div className="row g-4 flex-grow-1">
        {/* Technologies Section */}
        <div className="col-md-6 d-flex flex-column">
          <div className="d-flex align-items-center mb-3">
            <FiCpu className="text-primary me-2" size={20} />
            <h6 className="mb-0 fw-bold">Tecnologías</h6>
          </div>
          
          <div className="border rounded-3 p-3 flex-grow-1" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <p className="small fw-bold mb-2" style={{ color: 'var(--text-secondary)' }}>Coincidentes ({matchingTechs.length})</p>
            <div className="d-flex flex-wrap gap-1 mb-3">
              {matchingTechs.length > 0 ? (
                matchingTechs.map((t, idx) => (
                  <span key={idx} className="badge bg-success-subtle text-success border border-success border-opacity-20 px-2 py-1.5 rounded-2 text-xs d-inline-flex align-items-center">
                    <FiCheckCircle className="me-1" /> {t}
                  </span>
                ))
              ) : (
                <span className="text-xs small" style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Ninguna coincidencia detectada</span>
              )}
            </div>

            <p className="small fw-bold mb-2" style={{ color: 'var(--text-secondary)' }}>Faltantes ({missingTechs.length})</p>
            <div className="d-flex flex-wrap gap-1">
              {missingTechs.length > 0 ? (
                missingTechs.map((t, idx) => (
                  <span key={idx} className="badge bg-danger-subtle text-danger border border-danger border-opacity-20 px-2 py-1.5 rounded-2 text-xs d-inline-flex align-items-center">
                    <FiXCircle className="me-1" /> {t}
                  </span>
                ))
              ) : (
                <span className="text-success text-xs small fw-semibold">¡Cumples con todas!</span>
              )}
            </div>
          </div>
        </div>

        {/* Core Skills Section */}
        <div className="col-md-6 d-flex flex-column">
          <div className="d-flex align-items-center mb-3">
            <FiCompass className="text-primary me-2" size={20} />
            <h6 className="mb-0 fw-bold">Habilidades Core</h6>
          </div>

          <div className="border rounded-3 p-3 flex-grow-1" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <p className="small fw-bold mb-2" style={{ color: 'var(--text-secondary)' }}>Coincidentes ({matchingSkills.length})</p>
            <div className="d-flex flex-wrap gap-1 mb-3">
              {matchingSkills.length > 0 ? (
                matchingSkills.map((s, idx) => (
                  <span key={idx} className="badge bg-success-subtle text-success border border-success border-opacity-20 px-2 py-1.5 rounded-2 text-xs d-inline-flex align-items-center">
                    <FiCheckCircle className="me-1" /> {s}
                  </span>
                ))
              ) : (
                <span className="text-xs small" style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Sin habilidades coincidentes</span>
              )}
            </div>

            <p className="small fw-bold mb-2" style={{ color: 'var(--text-secondary)' }}>Faltantes ({missingSkills.length})</p>
            <div className="d-flex flex-wrap gap-1">
              {missingSkills.length > 0 ? (
                missingSkills.map((s, idx) => (
                  <span key={idx} className="badge bg-danger-subtle text-danger border border-danger border-opacity-20 px-2 py-1.5 rounded-2 text-xs d-inline-flex align-items-center">
                    <FiXCircle className="me-1" /> {s}
                  </span>
                ))
              ) : (
                <span className="text-success text-xs small fw-semibold">¡Cumples con todas!</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsComparison;
