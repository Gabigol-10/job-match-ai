import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

// Configure PDFJS Worker using local Vite asset URL resolution
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

/**
 * Extracts raw text from a PDF file.
 */
export const extractTextFromPDF = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const typedarray = new Uint8Array(e.target.result);
        const loadingTask = pdfjsLib.getDocument({ data: typedarray });
        const pdf = await loadingTask.promise;
        let text = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map(item => item.str).join(' ');
          text += pageText + '\n';
        }
        resolve(text);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Extracts raw text from a DOCX file using mammoth.
 */
export const extractTextFromDOCX = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target.result;
        const result = await mammoth.extractRawText({ arrayBuffer });
        resolve(result.value);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
};

// Comprehensive list of standard tech stack for scanning
const TECH_DATABASE = [
  'JavaScript', 'JS', 'TypeScript', 'TS', 'HTML5', 'HTML', 'CSS3', 'CSS', 'Sass', 'Less',
  'React', 'React.js', 'Next.js', 'Vue', 'Vue.js', 'Angular', 'Svelte', 'Remix',
  'Node.js', 'Node', 'Express', 'NestJS', 'Koa', 'Django', 'Flask', 'FastAPI',
  'Python', 'Java', 'Spring Boot', 'Spring', 'Hibernate', 'C#', '.NET', 'ASP.NET',
  'Go', 'Golang', 'Rust', 'Ruby', 'Ruby on Rails', 'PHP', 'Laravel', 'Symfony',
  'SQL', 'MySQL', 'PostgreSQL', 'Oracle', 'SQL Server', 'MongoDB', 'Redis', 'Cassandra',
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Firebase', 'Supabase', 'Heroku',
  'Git', 'GitHub', 'GitLab', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Webpack', 'Vite',
  'TailwindCSS', 'Bootstrap', 'Material UI', 'MUI', 'Chakra UI', 'Framer Motion',
  'Redux', 'Zustand', 'Recoil', 'MobX', 'GraphQL', 'Apollo', 'REST APIs', 'REST',
  'Jest', 'Cypress', 'Playwright', 'Testing Library', 'Mocha', 'Chai', 'JUnit'
];

/**
 * Heuristic parsing of extracted CV text to build structured user profiles.
 */
export const parseCVText = (text, fileName = '') => {
  const cleanText = text.replace(/\s+/g, ' ');
  
  // 1. Extract Email
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i;
  const emailMatch = text.match(emailRegex);
  const email = emailMatch ? emailMatch[0] : '';

  // 2. Extract Name (Heuristic)
  // Check the first lines of the text before the email or fallback to file name
  let name = '';
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length > 0) {
    // Pick first line if it does not contain '@' or 'curriculum' or 'resume' and is short
    const firstLine = lines[0];
    if (!firstLine.includes('@') && firstLine.length < 50 && !/resume|cv|curriculum|hoja/i.test(firstLine)) {
      name = firstLine;
    }
  }
  if (!name && fileName) {
    name = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
  }
  if (!name) name = 'Candidato Profesional';

  // 3. Extract Technologies
  const detectedTech = [];
  TECH_DATABASE.forEach(tech => {
    // Match word boundaries to prevent matching 'Java' in 'JavaScript' incorrectly
    let escaped = tech.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    // Special boundary checks
    let regexStr = `\\b${escaped}\\b`;
    if (tech === 'C#') regexStr = `\\bC#\\b`;
    if (tech === '.NET') regexStr = `\\.NET\\b`;
    if (tech === 'Node.js') regexStr = `\\bNode\\.js\\b`;
    if (tech === 'Next.js') regexStr = `\\bNext\\.js\\b`;
    if (tech === 'Vue.js') regexStr = `\\bVue\\.js\\b`;
    if (tech === 'HTML5') regexStr = `\\bHTML5\\b`;
    if (tech === 'CSS3') regexStr = `\\bCSS3\\b`;

    const regex = new RegExp(regexStr, 'i');
    if (regex.test(cleanText)) {
      // Normalize name representation from standard DB
      detectedTech.push(tech);
    }
  });

  // 4. Extract Experience (Heuristic)
  // Search for "X years", "X años", "experiencia de X"
  let experienceYears = 1; // Default fallback
  const expPatterns = [
    /(\d+)\+?\s*(years|yrs|años)\s+(of\s+)?experience/i,
    /(\d+)\+?\s*(years|yrs|años)\s+de\s+experiencia/i,
    /experiencia\s*(de\s*)?:?\s*(\d+)\s*(years|años)/i,
    /(\d+)\s*años/i,
    /(\d+)\s*years/i
  ];

  for (const pattern of expPatterns) {
    const match = cleanText.match(pattern);
    if (match) {
      // Find the group index containing the digits
      const digits = match.find(g => /^\d+$/.test(g));
      if (digits) {
        const val = parseInt(digits, 10);
        if (val > 0 && val < 40) { // realistic bound
          experienceYears = val;
          break;
        }
      }
    }
  }

  // 5. Extract Education (Heuristic)
  const educationKeywords = [
    'Universidad', 'University', 'Bachelor', 'Degree', 'Licenciatura', 'Ingeniero',
    'Ingeniería', 'Master', 'Maestría', 'Bootcamp', 'Graduado', 'Diploma', 'Certificación',
    'Tecnólogo', 'Bachiller'
  ];
  const detectedEducation = [];
  
  // Find lines containing education keywords
  lines.forEach(line => {
    const hasKeyword = educationKeywords.some(keyword => 
      new RegExp(`\\b${keyword}\\b`, 'i').test(line)
    );
    if (hasKeyword && line.length < 150) {
      detectedEducation.push(line);
    }
  });

  // Provide a generic fallback if no specific lines detected
  const education = detectedEducation.length > 0 
    ? detectedEducation.slice(0, 3).join(' | ') 
    : 'Educación Superior / Autodidacta';

  return {
    name,
    email,
    technologies: Array.from(new Set(detectedTech)),
    experience: experienceYears,
    education
  };
};
