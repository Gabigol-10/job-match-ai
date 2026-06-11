import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';

/**
 * Exports analysis data to a professional PDF document.
 */
export const exportToPDF = (cvData, jobOffer, matchResult) => {
  const doc = new jsPDF();
  const primaryColor = '#2563EB';
  const darkColor = '#0F172A';
  const grayColor = '#475569';

  // Title / Header
  doc.setFillColor(15, 23, 42); // Navy background
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('JobMatch AI - Reporte de Empleabilidad', 15, 25);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 160, 25);

  // Candidate Profile
  doc.setTextColor(darkColor);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Resumen del Candidato', 15, 55);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nombre: ${cvData.name || 'Candidato Profesional'}`, 15, 65);
  doc.text(`Correo Electrónico: ${cvData.email || 'No especificado'}`, 15, 72);
  doc.text(`Años de Experiencia: ${cvData.experience || 0} años`, 15, 79);
  doc.text(`Educación Extraída: ${cvData.education || 'No especificado'}`, 15, 86);

  // Job Offer Details
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('2. Oferta Laboral de Referencia', 15, 100);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Puesto: ${jobOffer.title} - ${jobOffer.level}`, 15, 110);
  doc.text(`Empresa: ${jobOffer.company}`, 15, 117);
  doc.text(`Ubicación: ${jobOffer.location}`, 15, 124);
  doc.text(`Años Requeridos: ${jobOffer.experienceRequired} años`, 15, 131);

  // Compatibility Score Section
  doc.setFillColor(248, 250, 252);
  doc.rect(15, 140, 180, 25, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.rect(15, 140, 180, 25, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor);
  doc.text('Compatibilidad General:', 25, 155);
  
  doc.setFontSize(16);
  doc.setTextColor(matchResult.score >= 80 ? '#10B981' : matchResult.score >= 60 ? '#F59E0B' : '#EF4444');
  doc.text(`${matchResult.score}% - ${matchResult.status}`, 85, 156);

  // Skills Table / Metrics
  doc.setTextColor(darkColor);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('3. Desglose del Análisis', 15, 180);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Coincidencia de Tecnologías: ${matchResult.techScore}%`, 15, 190);
  doc.text(`Coincidencia de Habilidades: ${matchResult.skillScore}%`, 15, 197);
  doc.text(`Coincidencia de Experiencia: ${matchResult.experienceScore}%`, 15, 204);

  // Recommendations Page Break or Section
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('4. Recomendaciones Inteligentes', 15, 220);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  let currentY = 230;
  matchResult.recommendations.forEach((rec, idx) => {
    if (currentY > 275) {
      doc.addPage();
      currentY = 20;
    }
    doc.text(`• ${rec.text}`, 15, currentY, { maxWidth: 180 });
    currentY += 12;
  });

  // Save PDF
  doc.save(`JobMatch_AI_${(cvData.name || 'CV').replace(/\s+/g, '_')}_Reporte.pdf`);
};

/**
 * Exports analysis data to a formatted Excel sheet.
 */
export const exportToExcel = (cvData, jobOffer, matchResult) => {
  // Sheet 1: General Summary
  const summaryData = [
    ['JobMatch AI - Reporte de Compatibilidad'],
    [],
    ['INFORMACIÓN DEL CANDIDATO'],
    ['Nombre', cvData.name || 'Candidato Profesional'],
    ['Correo', cvData.email || 'No especificado'],
    ['Años de Experiencia', cvData.experience || 0],
    ['Educación', cvData.education || 'No especificado'],
    [],
    ['INFORMACIÓN DE LA OFERTA'],
    ['Puesto', jobOffer.title],
    ['Empresa', jobOffer.company],
    ['Nivel', jobOffer.level],
    ['Experiencia Requerida', jobOffer.experienceRequired],
    [],
    ['COMPATIBILIDAD'],
    ['Puntuación de Coincidencia', `${matchResult.score}%`],
    ['Clasificación', matchResult.status],
    ['Match de Tecnologías', `${matchResult.techScore}%`],
    ['Match de Habilidades', `${matchResult.skillScore}%`],
    ['Match de Experiencia', `${matchResult.experienceScore}%`]
  ];

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);

  // Sheet 2: Skills Breakdown & Recs
  const breakdownHeaders = [['Categoría', 'Detalle', 'Estado / Impacto']];
  const breakDownRows = [];

  // Match techs
  matchResult.matchingTechs.forEach(t => {
    breakDownRows.push(['Tecnología Encontrada', t, 'Coincidencia']);
  });
  matchResult.missingTechs.forEach(t => {
    breakDownRows.push(['Tecnología Faltante', t, 'Requerido']);
  });

  // Match skills
  matchResult.matchingSkills.forEach(s => {
    breakDownRows.push(['Habilidad Encontrada', s, 'Coincidencia']);
  });
  matchResult.missingSkills.forEach(s => {
    breakDownRows.push(['Habilidad Faltante', s, 'Requerido']);
  });

  // Recommendations
  matchResult.recommendations.forEach(r => {
    breakDownRows.push(['Recomendación', r.text, r.impact.toUpperCase()]);
  });

  const wsBreakdown = XLSX.utils.aoa_to_sheet([...breakdownHeaders, ...breakDownRows]);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen');
  XLSX.utils.book_append_sheet(wb, wsBreakdown, 'Detalles y Habilidades');

  XLSX.writeFile(wb, `JobMatch_AI_${(cvData.name || 'CV').replace(/\s+/g, '_')}_Report.xlsx`);
};
