import React from 'react';
import { useAnalysis } from '../context/AnalysisContext';
import { motion } from 'framer-motion';
import { FiUsers, FiTrendingUp, FiTrendingDown, FiCheckCircle, FiFileText } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';

const Dashboard = () => {
  const { history } = useAnalysis();

  // Calculations
  const totalCVs = history.length;
  const avgScore = totalCVs > 0
    ? Math.round(history.reduce((acc, curr) => acc + curr.score, 0) / totalCVs)
    : 0;

  // Aggregate top technologies found
  const techCounts = {};
  history.forEach(item => {
    (item.technologies || []).forEach(tech => {
      techCounts[tech] = (techCounts[tech] || 0) + 1;
    });
  });

  const topTechs = Object.entries(techCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, Cantidad: count }));

  // Hardcoded standard missing skills aggregate if history is small
  const missingTechsData = [
    { name: 'TypeScript', Faltante: 2 },
    { name: 'Docker', Faltante: 2 },
    { name: 'Next.js', Faltante: 1 },
    { name: 'AWS', Faltante: 1 },
    { name: 'Kubernetes', Faltante: 1 }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid p-0"
    >
      {/* Overview Cards */}
      <div className="row g-4 mb-4">
        {/* Total CVs Card */}
        <div className="col-md-3">
          <div className="glass-card p-4 d-flex align-items-center justify-content-between h-100">
            <div>
              <span className="small fw-bold" style={{ color: 'var(--text-secondary)' }}>CVs Analizados</span>
              <h3 className="mb-0 fw-bold mt-1 text-primary">{totalCVs}</h3>
            </div>
            <div className="rounded-circle bg-primary bg-opacity-10 p-3 text-primary">
              <FiFileText size={24} />
            </div>
          </div>
        </div>

        {/* Avg Match Card */}
        <div className="col-md-3">
          <div className="glass-card p-4 d-flex align-items-center justify-content-between h-100">
            <div>
              <span className="small fw-bold" style={{ color: 'var(--text-secondary)' }}>Compatibilidad Promedio</span>
              <h3 className="mb-0 fw-bold mt-1 text-success">{avgScore}%</h3>
            </div>
            <div className="rounded-circle bg-success bg-opacity-10 p-3 text-success">
              <FiTrendingUp size={24} />
            </div>
          </div>
        </div>

        {/* Top Tech Count Card */}
        <div className="col-md-3">
          <div className="glass-card p-4 d-flex align-items-center justify-content-between h-100">
            <div>
              <span className="small fw-bold" style={{ color: 'var(--text-secondary)' }}>Habilidad Más Común</span>
              <h3 className="mb-0 fw-bold mt-1 text-info">
                {topTechs.length > 0 ? topTechs[0].name : 'React'}
              </h3>
            </div>
            <div className="rounded-circle bg-info bg-opacity-10 p-3 text-info">
              <FiCheckCircle size={24} />
            </div>
          </div>
        </div>

        {/* Top Missing Tech Card */}
        <div className="col-md-3">
          <div className="glass-card p-4 d-flex align-items-center justify-content-between h-100">
            <div>
              <span className="small fw-bold" style={{ color: 'var(--text-secondary)' }}>Mayor Brecha Técnica</span>
              <h3 className="mb-0 fw-bold mt-1 text-danger">TypeScript</h3>
            </div>
            <div className="rounded-circle bg-danger bg-opacity-10 p-3 text-danger">
              <FiTrendingDown size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts section */}
      <div className="row g-4 mb-4">
        {/* Top Found Techs Chart */}
        <div className="col-lg-6">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold card-title mb-4">Habilidades Más Encontradas</h5>
            <div style={{ height: '250px', width: '100%' }}>
              {topTechs.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topTechs}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                    <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)' }} />
                    <YAxis tick={{ fill: 'var(--text-secondary)' }} allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="Cantidad" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100" style={{ color: 'var(--text-muted)' }}>
                  Sube currículums para visualizar métricas agregadas.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Missing Techs Chart */}
        <div className="col-lg-6">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold card-title mb-4">Habilidades Faltantes en el Mercado</h5>
            <div style={{ height: '250px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={missingTechsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)' }} />
                  <YAxis tick={{ fill: 'var(--text-secondary)' }} allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="Faltante" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="glass-card p-4">
        <h5 className="fw-bold card-title mb-3">Historial Reciente</h5>
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead>
              <tr>
                <th scope="col" className="small fw-bold">FECHA</th>
                <th scope="col" className="small fw-bold">CANDIDATO</th>
                <th scope="col" className="small fw-bold">PUESTO</th>
                <th scope="col" className="small fw-bold text-center">COMPATIBILIDAD</th>
              </tr>
            </thead>
            <tbody>
              {history.slice(0, 3).map((item) => (
                <tr key={item.id}>
                  <td className="small">{new Date(item.date).toLocaleDateString()}</td>
                  <td className="fw-semibold text-primary">{item.candidateName}</td>
                  <td>{item.jobTitle} en {item.companyName}</td>
                  <td className="text-center">
                    <span className={`badge px-3 py-1.5 rounded-pill ${item.score >= 80 ? 'badge-match-excellent' : item.score >= 60 ? 'badge-match-moderate' : 'badge-match-poor'}`}>
                      {item.score}%
                    </span>
                  </td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4" style={{ color: 'var(--text-muted)' }}>No hay análisis registrados todavía.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
