import React from 'react';
import { exportToPDF, exportToExcel } from '../utils/exporter';
import { FiFileText, FiDownload, FiCheck, FiSliders } from 'react-icons/fi';
import Swal from 'sweetalert2';

const ReportsCenter = ({ currentAnalysis }) => {
  const handleExportPDF = () => {
    if (!currentAnalysis) return;
    try {
      exportToPDF(
        currentAnalysis.cvData || currentAnalysis,
        currentAnalysis.jobOffer || currentAnalysis,
        currentAnalysis.matchResult || currentAnalysis
      );
      Swal.fire({
        icon: 'success',
        title: 'PDF Descargado',
        text: 'El reporte en PDF se ha generado correctamente.',
        confirmButtonColor: '#2563eb'
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error al exportar',
        text: 'Ocurrió un problema construyendo el PDF.',
        confirmButtonColor: '#2563eb'
      });
    }
  };

  const handleExportExcel = () => {
    if (!currentAnalysis) return;
    try {
      exportToExcel(
        currentAnalysis.cvData || currentAnalysis,
        currentAnalysis.jobOffer || currentAnalysis,
        currentAnalysis.matchResult || currentAnalysis
      );
      Swal.fire({
        icon: 'success',
        title: 'Excel Descargado',
        text: 'El archivo Excel se ha descargado correctamente.',
        confirmButtonColor: '#2563eb'
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error al exportar',
        text: 'Ocurrió un problema construyendo el Excel.',
        confirmButtonColor: '#2563eb'
      });
    }
  };

  if (!currentAnalysis) {
    return (
      <div className="glass-card p-5 text-center">
        <FiFileText size={48} className="mb-3" style={{ color: 'var(--text-muted)' }} />
        <h5>Centro de Reportes</h5>
        <p className="small max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
          No hay ningún análisis seleccionado para exportación. Por favor, realiza una comparación en la pestaña de <strong>Analizador</strong> o selecciona un registro del <strong>Historial</strong>.
        </p>
      </div>
    );
  }

  const { candidateName, jobTitle, companyName, score, status } = currentAnalysis;

  return (
    <div className="glass-card p-4 w-100">
      <h5 className="mb-4 fw-bold card-title">Centro de Reportes y Exportación</h5>

      <div className="row g-4">
        {/* Executive summary card */}
        <div className="col-lg-6">
          <div className="border rounded-3 p-4 h-100" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <h6 className="fw-bold mb-3 text-primary uppercase text-sm">Resumen Ejecutivo del Perfil</h6>
            <div className="d-flex flex-column gap-2.5">
              <div>
                <span className="small d-block" style={{ color: 'var(--text-secondary)' }}>Candidato</span>
                <span className="fw-semibold">{candidateName}</span>
              </div>
              <div>
                <span className="small d-block" style={{ color: 'var(--text-secondary)' }}>Puesto de Destino</span>
                <span className="fw-semibold">{jobTitle} en {companyName}</span>
              </div>
              <div className="row mt-2.5">
                <div className="col-6">
                  <span className="small d-block" style={{ color: 'var(--text-secondary)' }}>Compatibilidad</span>
                  <span className="fw-bold text-primary fs-5">{score}%</span>
                </div>
                <div className="col-6">
                  <span className="small d-block" style={{ color: 'var(--text-secondary)' }}>Clasificación</span>
                  <span className="fw-bold text-success fs-6">{status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action controls */}
        <div className="col-lg-6 d-flex flex-column justify-content-center">
          <div className="p-3 border rounded-3 mb-3" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
            <h6 className="small fw-bold mb-2 d-flex align-items-center" style={{ color: 'var(--text-secondary)' }}>
              <FiCheck className="text-success me-1" /> Elementos Incluidos en el Reporte
            </h6>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <li>• Puntuación total de coincidencia</li>
              <li>• Desglose detallado de habilidades encontradas y faltantes</li>
              <li>• Años de experiencia del candidato vs requerimiento</li>
              <li>• Consejos y recomendaciones de mejora personalizados</li>
            </ul>
          </div>

          <div className="row g-2">
            <div className="col-sm-6">
              <button
                onClick={handleExportPDF}
                className="btn btn-primary-custom w-100 d-flex align-items-center justify-content-center gap-2"
              >
                <FiDownload /> Descargar PDF
              </button>
            </div>
            <div className="col-sm-6">
              <button
                onClick={handleExportExcel}
                className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center gap-2"
                style={{ padding: '0.6rem 1.5rem', borderRadius: '8px', fontWeight: '500' }}
              >
                <FiSliders /> Descargar Excel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsCenter;
