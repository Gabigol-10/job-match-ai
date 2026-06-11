import React, { useState } from 'react';
import { useAnalysis } from '../context/AnalysisContext';
import { FiTrash2, FiEye, FiSearch, FiSliders, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import Swal from 'sweetalert2';

const AnalysisHistory = () => {
  const { history, deleteAnalysis, setCurrentAnalysis } = useAnalysis();
  const [search, setSearch] = useState('');
  const [scoreFilter, setScoreFilter] = useState('all'); // 'all' | 'high' (80+) | 'medium' (60-79) | 'low' (<60)
  const [jobFilter, setJobFilter] = useState('all');

  // Compute unique jobs for filter dropdown
  const uniqueJobs = Array.from(new Set(history.map(item => item.jobTitle)));

  // Filter history
  const filteredHistory = history.filter(item => {
    const matchesSearch = 
      item.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      item.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
      item.companyName.toLowerCase().includes(search.toLowerCase());

    let matchesScore = true;
    if (scoreFilter === 'high') matchesScore = item.score >= 80;
    else if (scoreFilter === 'medium') matchesScore = item.score >= 60 && item.score < 80;
    else if (scoreFilter === 'low') matchesScore = item.score < 60;

    const matchesJob = jobFilter === 'all' || item.jobTitle === jobFilter;

    return matchesSearch && matchesScore && matchesJob;
  });

  const handleDelete = (id, candidateName) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `Eliminarás el registro de análisis para ${candidateName}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).withContext({}).then((result) => {
      if (result.isConfirmed) {
        deleteAnalysis(id);
        Swal.fire({
          title: 'Eliminado',
          text: 'El registro ha sido eliminado con éxito.',
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });
      }
    });
  };

  const getScoreBadgeClass = (score) => {
    if (score >= 80) return 'badge-match-excellent';
    if (score >= 60) return 'badge-match-moderate';
    return 'badge-match-poor';
  };

  return (
    <div className="glass-card p-4 w-100">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h5 className="mb-0 fw-bold card-title">Historial de Análisis</h5>
        <span className="badge bg-primary px-3 py-2 rounded-pill small">
          {filteredHistory.length} Registros
        </span>
      </div>

      {/* Filters Bar */}
      <div className="row g-3 mb-4">
        {/* Search */}
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text border-end-0">
              <FiSearch />
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Buscar candidato o puesto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Score filter */}
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text border-end-0">
              <FiTrendingUp />
            </span>
            <select
              className="form-select border-start-0"
              value={scoreFilter}
              onChange={(e) => setScoreFilter(e.target.value)}
            >
              <option value="all">Todas las compatibilidades</option>
              <option value="high">Alta (80% - 100%)</option>
              <option value="medium">Media (60% - 79%)</option>
              <option value="low">Baja (Menor a 60%)</option>
            </select>
          </div>
        </div>

        {/* Job Title Filter */}
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text border-end-0">
              <FiSliders />
            </span>
            <select
              className="form-select border-start-0"
              value={jobFilter}
              onChange={(e) => setJobFilter(e.target.value)}
            >
              <option value="all">Todos los puestos</option>
              {uniqueJobs.map((job, idx) => (
                <option key={idx} value={job}>
                  {job}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th scope="col" className="small fw-bold">FECHA</th>
              <th scope="col" className="small fw-bold">CANDIDATO</th>
              <th scope="col" className="small fw-bold">PUESTO / EMPRESA</th>
              <th scope="col" className="small fw-bold text-center">COMPATIBILIDAD</th>
              <th scope="col" className="small fw-bold text-end">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item) => (
                <tr key={item.id}>
                  <td className="text-nowrap small">
                    <FiCalendar className="me-1" />
                    {new Date(item.date).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="fw-semibold text-primary">{item.candidateName}</div>
                    <div className="small" style={{ color: 'var(--text-muted)' }}>{item.candidateEmail || 'Sin email'}</div>
                  </td>
                  <td>
                    <div className="fw-semibold">{item.jobTitle}</div>
                    <div className="small" style={{ color: 'var(--text-muted)' }}>{item.companyName}</div>
                  </td>
                  <td className="text-center">
                    <span className={`badge px-3 py-1.5 rounded-pill font-semibold ${getScoreBadgeClass(item.score)}`}>
                      {item.score}%
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        onClick={() => setCurrentAnalysis(item)}
                        className="btn btn-sm btn-outline-primary d-flex align-items-center"
                        title="Ver Detalles"
                      >
                        <FiEye className="me-1" /> Ver
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.candidateName)}
                        className="btn btn-sm btn-outline-danger d-flex align-items-center"
                        title="Eliminar"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-5" style={{ color: 'var(--text-muted)' }}>
                  No se encontraron registros de análisis que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnalysisHistory;
