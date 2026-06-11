import React, { useState } from 'react';
import { demoJobs } from '../data/demoJobs';
import { FiBriefcase, FiCode, FiAward } from 'react-icons/fi';

// Simple tech database for job extraction matching
const SCAN_TECHS = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Spring Boot', 'Java', 'Python',
  'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Next.js', 'HTML5', 'CSS3', 'Sass',
  'Redux', 'Git', 'Kubernetes', 'Express', 'TailwindCSS'
];

const JobAnalyzer = ({ onJobSelected, selectedJob }) => {
  const [activeTab, setActiveTab] = useState('demo'); // 'demo' | 'custom'
  const [customText, setCustomText] = useState('');
  const [customTitle, setCustomTitle] = useState('Frontend Developer');
  const [customExp, setCustomExp] = useState(3);
  const [customCompany, setCustomCompany] = useState('Empresa Corporativa');

  const handleDemoSelect = (jobId) => {
    const job = demoJobs.find(j => j.id === jobId);
    if (job) onJobSelected(job);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customText.trim()) return;

    // Smart heuristic parser on custom job descriptions
    const cleanText = customText.replace(/\s+/g, ' ');
    const detectedTechs = [];
    SCAN_TECHS.forEach(tech => {
      const regex = new RegExp(`\\b${tech.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
      if (regex.test(cleanText)) {
        detectedTechs.push(tech);
      }
    });

    const mockJob = {
      id: `custom-${Date.now()}`,
      title: customTitle,
      company: customCompany,
      level: customExp >= 5 ? 'Senior' : customExp >= 2 ? 'Intermediate' : 'Junior',
      location: 'Remoto',
      experienceRequired: parseInt(customExp, 10),
      description: customText.slice(0, 150) + '...',
      technologies: detectedTechs.length > 0 ? detectedTechs : ['React', 'JavaScript', 'Git'],
      skills: ['REST APIs', 'Clean Code', 'Git flow']
    };

    onJobSelected(mockJob);
  };

  return (
    <div className="glass-card p-4 h-100 d-flex flex-column">
      <h5 className="mb-3 fw-bold card-title">2. Selecciona u Oferta Laboral</h5>

      {/* Tabs */}
      <ul className="nav nav-pills mb-3 gap-2" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link btn btn-sm rounded-pill px-3 ${activeTab === 'demo' ? 'active bg-primary' : 'btn-secondary-custom'}`}
            onClick={() => setActiveTab('demo')}
            type="button"
          >
            Ofertas Demo (5)
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link btn btn-sm rounded-pill px-3 ${activeTab === 'custom' ? 'active bg-primary' : 'btn-secondary-custom'}`}
            onClick={() => setActiveTab('custom')}
            type="button"
          >
            Pegar Oferta Propia
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      <div className="tab-content flex-grow-1">
        {activeTab === 'demo' ? (
          <div className="d-flex flex-column gap-2 overflow-y-auto" style={{ maxHeight: '380px' }}>
            {demoJobs.map((job) => {
              const isSelected = selectedJob && selectedJob.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => handleDemoSelect(job.id)}
                  className={`p-3 rounded-3 border cursor-pointer transition-all d-flex justify-content-between align-items-center ${
                    isSelected ? 'border-primary bg-primary bg-opacity-10 text-primary' : 'bg-transparent'
                  }`}
                  style={{ 
                    cursor: 'pointer', 
                    transition: 'all 0.2s',
                    ...(!isSelected && { borderColor: 'var(--border-color)' })
                  }}
                >
                  <div>
                    <h6 className="mb-1 fw-bold text-primary">{job.title}</h6>
                    <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>{job.company} • {job.level} • {job.experienceRequired} {job.experienceRequired === 1 ? 'año' : 'años'} req.</p>
                  </div>
                  <FiBriefcase className={isSelected ? 'text-primary' : ''} style={!isSelected ? { color: 'var(--text-muted)' } : {}} size={20} />
                </div>
              );
            })}
          </div>
        ) : (
          <form onSubmit={handleCustomSubmit} className="d-flex flex-column gap-3">
            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Nombre del Puesto</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Ej: Senior React Developer"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Nombre de la Empresa</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={customCompany}
                  onChange={(e) => setCustomCompany(e.target.value)}
                  placeholder="Ej: Stripe SaaS"
                />
              </div>
            </div>

            <div className="row g-2">
              <div className="col-12">
                <label className="form-label small fw-semibold">Años de Experiencia Requerida</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  min="0"
                  max="20"
                  value={customExp}
                  onChange={(e) => setCustomExp(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="form-label small fw-semibold">Descripción / Requisitos de la Oferta</label>
              <textarea
                className="form-control form-control-sm"
                rows="5"
                placeholder="Pega la descripción completa del empleo aquí. Buscaremos palabras clave y tecnologías requeridas."
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary-custom btn-sm w-100 mt-auto">
              Analizar y Cargar Requisitos
            </button>
          </form>
        )}
      </div>

      {selectedJob && (
        <div className="mt-3 border rounded-3 p-3 text-start" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
          <h6 className="small fw-bold mb-2 text-primary d-flex align-items-center">
            <FiAward className="me-1" /> Requisitos Seleccionados:
          </h6>
          <p className="small mb-1"><strong>Puesto:</strong> {selectedJob.title} ({selectedJob.level})</p>
          <p className="small mb-1"><strong>Experiencia:</strong> {selectedJob.experienceRequired} {selectedJob.experienceRequired === 1 ? 'año' : 'años'} requerida</p>
          <div className="d-flex flex-wrap gap-1 mt-2">
            {selectedJob.technologies.slice(0, 8).map((t, idx) => (
              <span key={idx} className="badge bg-secondary small text-xs d-flex align-items-center">
                <FiCode className="me-1" /> {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobAnalyzer;
