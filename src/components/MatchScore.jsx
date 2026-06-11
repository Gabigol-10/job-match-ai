import React from 'react';
import { motion } from 'framer-motion';

const MatchScore = ({ score, status, statusClass }) => {
  // Circular gauge config
  const radius = 50;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getStatusColor = () => {
    switch (statusClass) {
      case 'excellent':
        return '#10b981'; // Success Green
      case 'good':
        return '#2563eb'; // Professional Blue
      case 'moderate':
        return '#f59e0b'; // Warning Orange
      default:
        return '#ef4444'; // Danger Red
    }
  };

  const getBadgeClass = () => {
    switch (statusClass) {
      case 'excellent':
        return 'badge-match-excellent';
      case 'good':
        return 'badge-match-good';
      case 'moderate':
        return 'badge-match-moderate';
      default:
        return 'badge-match-poor';
    }
  };

  return (
    <div className="glass-card p-4 h-100 text-center d-flex flex-column justify-content-center align-items-center">
      <h5 className="mb-4 fw-bold card-title w-100">Puntaje de Compatibilidad</h5>

      <div className="position-relative d-inline-flex mb-3">
        <svg height={radius * 2} width={radius * 2}>
          {/* Background circle */}
          <circle
            stroke="var(--border-color)"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress circle */}
          <motion.circle
            stroke={getStatusColor()}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            transform={`rotate(-90 ${radius} ${radius})`}
          />
        </svg>

        {/* Text score centered inside circle */}
        <div className="position-absolute w-100 h-100 top-0 start-0 d-flex justify-content-center align-items-center flex-column">
          <span className="fs-1 fw-extrabold" style={{ fontFamily: 'var(--font-heading)' }}>
            {score}%
          </span>
        </div>
      </div>

      <div className="mt-2">
        <span className={`badge px-3 py-2 rounded-pill fs-6 ${getBadgeClass()}`}>
          {status}
        </span>
      </div>

      <p className="small mt-3 px-3 mb-0" style={{ color: 'var(--text-secondary)' }}>
        Este puntaje representa la compatibilidad ponderada del currículum con la oferta en base a tecnologías (50%), experiencia (30%) y habilidades (20%).
      </p>
    </div>
  );
};

export default MatchScore;
