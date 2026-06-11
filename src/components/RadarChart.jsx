import React, { useState } from 'react';
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const RadarChart = ({ techScore, skillScore, experienceScore }) => {
  const [chartType, setChartType] = useState('radar'); // 'radar' | 'bar'

  const data = [
    { subject: 'Tecnologías', Candidato: techScore, Requerido: 100 },
    { subject: 'Habilidades', Candidato: skillScore, Requerido: 100 },
    { subject: 'Experiencia', Candidato: experienceScore, Requerido: 100 }
  ];

  return (
    <div className="glass-card p-4 h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0 fw-bold card-title">Desglose de Compatibilidad</h5>
        <div className="btn-group btn-group-sm">
          <button
            onClick={() => setChartType('radar')}
            className={`btn btn-sm ${chartType === 'radar' ? 'btn-primary' : 'btn-outline-secondary'}`}
          >
            Radar
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`btn btn-sm ${chartType === 'bar' ? 'btn-primary' : 'btn-outline-secondary'}`}
          >
            Barras
          </button>
        </div>
      </div>

      <div className="flex-grow-1" style={{ minHeight: '260px', width: '100%' }}>
        <ResponsiveContainer width="100%" height={260}>
          {chartType === 'radar' ? (
            <RechartsRadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
              <PolarGrid stroke="var(--border-color)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--text-secondary)' }} />
              <Radar
                name="Candidato"
                dataKey="Candidato"
                stroke="#2563eb"
                fill="#2563eb"
                fillOpacity={0.4}
              />
              <Radar
                name="Requerido"
                dataKey="Requerido"
                stroke="#94a3b8"
                fill="#94a3b8"
                fillOpacity={0.1}
              />
              <Tooltip />
              <Legend />
            </RechartsRadarChart>
          ) : (
            <BarChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)' }} />
              <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-secondary)' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Candidato" fill="#2563eb" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Requerido" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RadarChart;
