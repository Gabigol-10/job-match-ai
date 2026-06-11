import React, { createContext, useState, useEffect, useContext } from 'react';
import { calculateMatch } from '../utils/matchEngine';
import { demoJobs } from '../data/demoJobs';

const AnalysisContext = createContext();

const MOCK_HISTORY = [
  {
    id: 'hist-1',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    candidateName: 'Alejandro Gómez',
    candidateEmail: 'alejandro.gomez@email.com',
    cvExperience: 4,
    jobTitle: 'Frontend Developer',
    companyName: 'TechFlow Solutions',
    score: 96,
    status: 'Excelente Match',
    class: 'excellent',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'React', 'Git', 'Sass', 'Redux', 'REST APIs', 'Responsive Design']
  },
  {
    id: 'hist-2',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    candidateName: 'Sofía Martínez',
    candidateEmail: 'sofia.martinez@email.com',
    cvExperience: 3,
    jobTitle: 'React Developer',
    companyName: 'StripePath SaaS',
    score: 82,
    status: 'Buen Match',
    class: 'good',
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'Git', 'State Management']
  },
  {
    id: 'hist-3',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    candidateName: 'Juan Pérez',
    candidateEmail: 'juan.perez@email.com',
    cvExperience: 2,
    jobTitle: 'Java Developer',
    companyName: 'Banco Futuro Corp',
    score: 58,
    status: 'Requiere mejoras',
    class: 'poor',
    technologies: ['Java', 'Git', 'SQL', 'Hibernate']
  }
];

export const AnalysisProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('jobmatch_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse history from localStorage', e);
      }
    }
    return MOCK_HISTORY;
  });

  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('jobmatch_history', JSON.stringify(history));
  }, [history]);

  const analyzeCVAndJob = async (cvData, jobOffer) => {
    setLoading(true);
    // Simulate smart parsing lag for UX feel
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const matchResult = calculateMatch(cvData, jobOffer);
      const newAnalysis = {
        id: `analysis-${Date.now()}`,
        date: new Date().toISOString(),
        candidateName: cvData.name || 'Candidato Profesional',
        candidateEmail: cvData.email || '',
        cvExperience: cvData.experience || 0,
        jobTitle: jobOffer.title,
        companyName: jobOffer.company,
        score: matchResult.score,
        status: matchResult.status,
        class: matchResult.class,
        technologies: cvData.technologies || [],
        cvData,
        jobOffer,
        matchResult
      };

      setHistory(prev => [newAnalysis, ...prev]);
      setCurrentAnalysis(newAnalysis);
      setLoading(false);
      return newAnalysis;
    } catch (error) {
      console.error('Analysis failed', error);
      setLoading(false);
      throw error;
    }
  };

  const deleteAnalysis = (id) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    if (currentAnalysis && currentAnalysis.id === id) {
      setCurrentAnalysis(null);
    }
  };

  const clearCurrent = () => {
    setCurrentAnalysis(null);
  };

  return (
    <AnalysisContext.Provider value={{
      history,
      currentAnalysis,
      loading,
      analyzeCVAndJob,
      deleteAnalysis,
      clearCurrent,
      setCurrentAnalysis
    }}>
      {children}
    </AnalysisContext.Provider>
  );
};

export const useAnalysis = () => {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
};
