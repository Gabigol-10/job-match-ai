import React, { useState } from 'react';
import { useAnalysis } from '../context/AnalysisContext';
import { motion } from 'framer-motion';
import CVUploader from '../components/CVUploader';
import JobAnalyzer from '../components/JobAnalyzer';
import MatchScore from '../components/MatchScore';
import RadarChart from '../components/RadarChart';
import SkillsComparison from '../components/SkillsComparison';
import RecommendationPanel from '../components/RecommendationPanel';
import Swal from 'sweetalert2';
import { FiTrendingUp, FiSettings, FiArrowRight, FiFileText } from 'react-icons/fi';

const Analyzer = () => {
  const { currentAnalysis, analyzeCVAndJob, loading, clearCurrent, setCurrentAnalysis } = useAnalysis();
  const [cvData, setCvData] = useState(null);
  const [jobOffer, setJobOffer] = useState(null);

  const handleCVParsed = (parsed) => {
    setCvData(parsed);
  };

  const handleJobSelected = (job) => {
    setJobOffer(job);
  };

  const handleAnalyze = async () => {
    if (!cvData) {
      Swal.fire({
        icon: 'warning',
        title: 'Falta Currículum',
        text: 'Por favor, sube y procesa tu currículum (PDF o DOCX) antes de analizar.',
        confirmButtonColor: '#2563eb'
      });
      return;
    }
    if (!jobOffer) {
      Swal.fire({
        icon: 'warning',
        title: 'Falta Oferta Laboral',
        text: 'Por favor, selecciona una oferta demo o pega una descripción laboral.',
        confirmButtonColor: '#2563eb'
      });
      return;
    }

    try {
      await analyzeCVAndJob(cvData, jobOffer);
    } catch (e) {
      Swal.fire({
        icon: 'error',
        title: 'Fallo el Análisis',
        text: 'Ocurrió un error inesperado al procesar la compatibilidad.',
        confirmButtonColor: '#2563eb'
      });
    }
  };

  const handleReset = () => {
    setCvData(null);
    setJobOffer(null);
    clearCurrent();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container-fluid p-0"
    >
      {/* If not analyzed and not loading, show inputs */}
      {!currentAnalysis && !loading && (
        <div className="row g-4">
          <div className="col-lg-6">
            <CVUploader onCVParsed={handleCVParsed} parsedData={cvData} />
          </div>
          <div className="col-lg-6">
            <JobAnalyzer onJobSelected={handleJobSelected} selectedJob={jobOffer} />
          </div>

          <div className="col-12 text-center mt-4">
            <button
              onClick={handleAnalyze}
              disabled={!cvData || !jobOffer}
              className="btn btn-primary-custom px-5 py-3 fs-5 d-inline-flex align-items-center gap-2"
            >
              Iniciar Análisis de Compatibilidad <FiArrowRight />
            </button>
          </div>
        </div>
      )}

      {/* Loading Skeleton Mode */}
      {loading && (
        <div className="row g-4">
          <div className="col-12 text-center my-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Procesando...</span>
            </div>
            <h5 className="mt-3 fw-bold">Calculando compatibilidad e identificando brechas de habilidades...</h5>
          </div>

          <div className="col-md-4">
            <div className="glass-card p-5 h-100">
              <div className="skeleton mb-3" style={{ height: '30px', width: '80%' }}></div>
              <div className="skeleton rounded-circle mx-auto mb-4" style={{ width: '120px', height: '120px' }}></div>
              <div className="skeleton mb-2" style={{ height: '20px', width: '60%', margin: '0 auto' }}></div>
              <div className="skeleton" style={{ height: '15px', width: '90%', margin: '0 auto' }}></div>
            </div>
          </div>

          <div className="col-md-8">
            <div className="glass-card p-5 h-100">
              <div className="skeleton mb-4" style={{ height: '30px', width: '40%' }}></div>
              <div className="row">
                <div className="col-6">
                  <div className="skeleton mb-2" style={{ height: '20px', width: '50%' }}></div>
                  <div className="skeleton mb-2" style={{ height: '35px', width: '100%' }}></div>
                  <div className="skeleton mb-2" style={{ height: '35px', width: '100%' }}></div>
                </div>
                <div className="col-6">
                  <div className="skeleton mb-2" style={{ height: '20px', width: '50%' }}></div>
                  <div className="skeleton mb-2" style={{ height: '35px', width: '100%' }}></div>
                  <div className="skeleton mb-2" style={{ height: '35px', width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results View */}
      {currentAnalysis && !loading && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="d-flex flex-column gap-4"
        >
          {/* Header Action Row */}
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <h4 className="fw-bold mb-1">Resultados de Compatibilidad</h4>
              <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>Análisis para <strong>{currentAnalysis.candidateName}</strong> contra la oferta <strong>{currentAnalysis.jobTitle}</strong></p>
            </div>
            <button onClick={handleReset} className="btn btn-secondary-custom btn-sm">
              Analizar Otro Candidato
            </button>
          </div>

          {/* Core Results Block */}
          <div className="row g-4">
            <div className="col-lg-4">
              <MatchScore
                score={currentAnalysis.matchResult.score}
                status={currentAnalysis.matchResult.status}
                statusClass={currentAnalysis.matchResult.class}
              />
            </div>

            <div className="col-lg-8">
              <RadarChart
                techScore={currentAnalysis.matchResult.techScore}
                skillScore={currentAnalysis.matchResult.skillScore}
                experienceScore={currentAnalysis.matchResult.experienceScore}
              />
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-7">
              <SkillsComparison
                matchingTechs={currentAnalysis.matchResult.matchingTechs}
                missingTechs={currentAnalysis.matchResult.missingTechs}
                matchingSkills={currentAnalysis.matchResult.matchingSkills}
                missingSkills={currentAnalysis.matchResult.missingSkills}
              />
            </div>

            <div className="col-lg-5">
              <RecommendationPanel recommendations={currentAnalysis.matchResult.recommendations} />
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Analyzer;
