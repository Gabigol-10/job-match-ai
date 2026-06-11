import React, { useState, useRef } from 'react';
import { extractTextFromPDF, extractTextFromDOCX, parseCVText } from '../utils/parser';
import { FiUploadCloud, FiFile, FiCheckCircle, FiLoader } from 'react-icons/fi';
import Swal from 'sweetalert2';

const CVUploader = ({ onCVParsed, parsedData }) => {
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [fileDetails, setFileDetails] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (file) => {
    const extension = file.name.split('.').pop().toLowerCase();
    if (extension !== 'pdf' && extension !== 'docx') {
      Swal.fire({
        icon: 'error',
        title: 'Formato no soportado',
        text: 'Por favor, sube un archivo PDF o DOCX de tu currículum.',
        confirmButtonColor: '#2563eb'
      });
      return;
    }

    setParsing(true);
    setFileDetails({ name: file.name, size: (file.size / 1024).toFixed(1) + ' KB' });

    try {
      let text = '';
      if (extension === 'pdf') {
        text = await extractTextFromPDF(file);
      } else {
        text = await extractTextFromDOCX(file);
      }

      if (!text || text.trim().length === 0) {
        throw new Error('El archivo no contiene texto legible.');
      }

      const parsed = parseCVText(text, file.name);
      onCVParsed(parsed);
      
      const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      Toast.fire({
        icon: 'success',
        title: 'Currículum extraído con éxito'
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error al procesar archivo',
        text: err.message || 'Ocurrió un problema extrayendo la información del currículum.',
        confirmButtonColor: '#2563eb'
      });
      setFileDetails(null);
    } finally {
      setParsing(false);
    }
  };

  const triggerClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="glass-card p-4 h-100 d-flex flex-column justify-content-center">
      <h5 className="mb-3 fw-bold card-title">1. Sube tu Currículum</h5>
      
      <div
        className={`dropzone-container p-5 text-center d-flex flex-column align-items-center justify-content-center flex-grow-1 ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerClick}
        style={{ minHeight: '220px' }}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="d-none"
          accept=".pdf,.docx"
          onChange={handleChange}
        />

        {parsing ? (
          <div className="d-flex flex-column align-items-center">
            <FiLoader size={48} className="text-primary mb-3 spin-anim animate-spin" style={{ animation: 'spin 1.5s linear infinite' }} />
            <p className="fw-semibold mb-1">Analizando documento...</p>
            <p className="text-sm small" style={{ color: 'var(--text-muted)' }}>Extrayendo información técnica con Inteligencia Artificial</p>
          </div>
        ) : parsedData ? (
          <div className="d-flex flex-column align-items-center">
            <FiCheckCircle size={48} className="text-success mb-3" />
            <p className="fw-semibold mb-1">Currículum Procesado</p>
            <span className="badge bg-secondary mb-2">{fileDetails?.name || 'CV cargado'}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerClick();
              }}
              className="btn btn-sm btn-outline-primary"
            >
              Cambiar archivo
            </button>
          </div>
        ) : (
          <div className="d-flex flex-column align-items-center">
            <FiUploadCloud size={48} style={{ color: 'var(--text-muted)' }} className="mb-3" />
            <p className="fw-semibold mb-1">Arrastra y suelta tu CV aquí</p>
            <p className="text-sm small mb-3" style={{ color: 'var(--text-muted)' }}>Soporta formatos PDF y Word (DOCX)</p>
            <button type="button" className="btn btn-primary-custom btn-sm">
              Seleccionar Archivo
            </button>
          </div>
        )}
      </div>

      {parsedData && !parsing && (
        <div className="mt-3 border rounded-3 p-3 text-start" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
          <p className="small mb-1"><strong>Nombre extraído:</strong> {parsedData.name}</p>
          <p className="small mb-1"><strong>Email:</strong> {parsedData.email || 'No identificado'}</p>
          <p className="small mb-1"><strong>Exp. estimada:</strong> {parsedData.experience} {parsedData.experience === 1 ? 'año' : 'años'}</p>
          <p className="small mb-0 text-truncate"><strong>Tecnologías ({parsedData.technologies.length}):</strong> {parsedData.technologies.slice(0, 5).join(', ')}{parsedData.technologies.length > 5 && '...'}</p>
        </div>
      )}
    </div>
  );
};

export default CVUploader;
