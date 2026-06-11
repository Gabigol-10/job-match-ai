/**
 * JobMatch AI matching engine.
 * Computes scores and generates tailored recommendation tips.
 */

export const calculateMatch = (cvData, jobOffer) => {
  if (!cvData || !jobOffer) return null;

  const cvTechs = (cvData.technologies || []).map(t => t.toLowerCase());
  const jobTechs = (jobOffer.technologies || []).map(t => t.toLowerCase());
  
  const cvSkills = (cvData.skills || []).map(s => s.toLowerCase());
  const jobSkills = (jobOffer.skills || []).map(s => s.toLowerCase());

  // 1. Technologies Match
  const matchingTechs = jobOffer.technologies.filter(tech => 
    cvTechs.includes(tech.toLowerCase())
  );
  const techScore = jobOffer.technologies.length > 0 
    ? Math.round((matchingTechs.length / jobOffer.technologies.length) * 100)
    : 100;

  // 2. Skills Match
  const matchingSkills = jobOffer.skills.filter(skill => 
    cvSkills.includes(skill.toLowerCase()) || 
    // Fallback: search for keywords inside CV technologies/education as well
    cvTechs.some(tech => skill.toLowerCase().includes(tech))
  );
  const skillScore = jobOffer.skills.length > 0
    ? Math.round((matchingSkills.length / jobOffer.skills.length) * 100)
    : 100;

  // 3. Experience Match
  const requiredExp = jobOffer.experienceRequired || 0;
  const cvExp = cvData.experience || 0;
  let experienceScore = 100;
  if (requiredExp > 0) {
    experienceScore = Math.round(Math.min((cvExp / requiredExp) * 100, 100));
  }

  // 4. Weighted Compatibility Score
  // Tech: 50%, Experience: 30%, Skills: 20%
  const totalScore = Math.round((techScore * 0.5) + (experienceScore * 0.3) + (skillScore * 0.2));

  // Determine feedback details
  let matchStatus = 'Requiere mejoras';
  let matchClass = 'poor';
  if (totalScore >= 95) {
    matchStatus = 'Excelente Match';
    matchClass = 'excellent';
  } else if (totalScore >= 80) {
    matchStatus = 'Buen Match';
    matchClass = 'good';
  } else if (totalScore >= 60) {
    matchStatus = 'Match Moderado';
    matchClass = 'moderate';
  }

  // Missing elements
  const missingTechs = jobOffer.technologies.filter(tech => 
    !cvTechs.includes(tech.toLowerCase())
  );
  const missingSkills = jobOffer.skills.filter(skill => 
    !cvSkills.includes(skill.toLowerCase()) &&
    !cvTechs.some(tech => skill.toLowerCase().includes(tech))
  );

  // 5. Generate Smart Recommendations
  const recommendations = [];
  
  if (missingTechs.length > 0) {
    // Top 3 missing tech suggestions
    missingTechs.slice(0, 3).forEach((tech, idx) => {
      const incrementVal = Math.round(50 / Math.max(jobOffer.technologies.length, 1));
      recommendations.push({
        id: `rec-tech-${idx}`,
        text: `Aprender o incluir ${tech} aumentaría tu compatibilidad estimada en un ${incrementVal}%.`,
        impact: 'high',
        type: 'technology',
        item: tech
      });
    });
  }

  if (missingSkills.length > 0) {
    missingSkills.slice(0, 2).forEach((skill, idx) => {
      recommendations.push({
        id: `rec-skill-${idx}`,
        text: `Agregar experiencia demostrable en "${skill}" mejoraría significativamente la solidez de tu perfil.`,
        impact: 'medium',
        type: 'skill',
        item: skill
      });
    });
  }

  // Experience advice
  if (cvExp < requiredExp) {
    recommendations.push({
      id: 'rec-exp',
      text: `El puesto requiere ${requiredExp} años de experiencia y registras ${cvExp}. Resalta tus proyectos personales o freelancing para compensar.`,
      impact: 'high',
      type: 'experience'
    });
  } else {
    recommendations.push({
      id: 'rec-exp-ok',
      text: `¡Excelente! Tu experiencia de ${cvExp} años cumple con el requisito mínimo de ${requiredExp} años para este rol.`,
      impact: 'low',
      type: 'success'
    });
  }

  return {
    score: totalScore,
    status: matchStatus,
    class: matchClass,
    techScore,
    skillScore,
    experienceScore,
    matchingTechs,
    missingTechs,
    matchingSkills,
    missingSkills,
    recommendations
  };
};
