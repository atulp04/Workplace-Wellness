import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const negativeQuestions = ['q1', 'q2', 'q3', 'q6', 'q7', 'q9', 'q10', 'q13', 'q14'];
const positiveQuestions = ['q4', 'q5', 'q8', 'q11', 'q12', 'q15'];

const interpretationLevels = [
    { range: '0 - 11', level: 'Serene & Balanced', description: 'You are experiencing very low levels of workplace stress. You likely feel calm, in control, and well-equipped to handle daily challenges. This indicates a highly positive and supportive work environment, or strong personal resilience.', colorClass: '#22c55e' },
    { range: '12 - 23', level: 'Coping & Resilient', description: 'You are experiencing low to moderate levels of workplace stress. While you encounter some stressors, you generally feel capable of managing them effectively. Your coping mechanisms are strong, and you maintain a good sense of balance and control in your professional life.', colorClass: '#84cc16' },
    { range: '24 - 35', level: 'Under Pressure', description: 'You are experiencing moderate levels of workplace stress. You might frequently feel the demands of your job, leading to occasional feelings of being overwhelmed or nervous. This level suggests that while you are generally managing, it\'s important to actively practice stress-reduction techniques and seek support if needed to prevent escalation.', colorClass: '#facc15' },
    { range: '36 - 47', level: 'Significant Strain', description: 'You are experiencing high levels of workplace stress. You likely feel frequently overwhelmed, nervous, and that work demands are significantly impacting your well-being. This level indicates a need for proactive intervention, such as discussing workload with your manager, seeking peer support, or exploring professional stress management strategies.', colorClass: '#f97316' },
    { range: '48 - 60', level: 'Critical Overload', description: 'You are experiencing very high, critical levels of workplace stress. This indicates severe and persistent feelings of being overwhelmed, a lack of control, and significant negative impact on your overall well-being. It is highly recommended to seek immediate support from HR, a manager, or a mental health professional to address these intense stressors and prevent burnout.', colorClass: '#ef4444' },
];

const InterpretationLevel = ({ range, level, description, colorClass, isHighlighted }) => (
    <div className={`mb-4 p-4 rounded-lg border-l-4 transition-all duration-500 ${isHighlighted ? 'shadow-lg scale-105' : 'bg-slate-50'}`} style={{ borderColor: colorClass }}>
        <p className="font-bold text-slate-800">{range} Points: <span className="font-extrabold" style={{ color: colorClass }}>{level}</span></p>
        <p className="text-slate-600">{description}</p>
    </div>
);

const WorkplaceStressScoring = ({ answers }) => {
  const navigate = useNavigate();

  const { totalScore, userInterpretation } = useMemo(() => {
    if (!answers) return { totalScore: null, userInterpretation: null };

    let score = 0;
    Object.entries(answers).forEach(([questionId, value]) => {
      if (negativeQuestions.includes(questionId)) {
        score += value;
      } else if (positiveQuestions.includes(questionId)) {
        score += (4 - value);
      }
    });

    const interpretation = interpretationLevels.find(level => {
        const [min, max] = level.range.split(' - ').map(Number);
        return score >= min && score <= max;
    });

    return { totalScore: score, userInterpretation: interpretation };
  }, [answers]);

  if (!answers) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="wellness-card p-8 text-center"
      >
        <h2 className="text-2xl font-bold text-slate-700 mb-4">No results to display.</h2>
        <p className="text-slate-600 mb-6">Please complete the assessment first to see your score.</p>
        <Button onClick={() => navigate('/assessments/stress/intro')}>Take Assessment</Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="wellness-card p-8"
    >
      <h1 className="text-3xl font-bold gradient-text mb-4">Your Workplace Stress Results</h1>
      
      <div className="text-center mb-8">
        <p className="text-slate-600 text-lg">Your total score is:</p>
        <motion.p 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
            className="text-7xl font-bold my-2" 
            style={{ color: userInterpretation?.colorClass || '#334155' }}
        >
            {totalScore}
        </motion.p>
        <p className="text-lg font-semibold" style={{ color: userInterpretation?.colorClass || '#334155' }}>
            {userInterpretation?.level}
        </p>
      </div>

      <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Your Stress Level Interpretation:</h3>
        <p className="text-slate-600 mb-6">Your score falls into the following category. See all levels for context.</p>
        
        <div className="space-y-4">
            {interpretationLevels.map(level => (
                <InterpretationLevel 
                    key={level.level} 
                    {...level} 
                    isHighlighted={userInterpretation?.level === level.level}
                />
            ))}
        </div>
      </div>

      <hr className="my-8" />
      
      <div>
        <h3 className="font-bold text-lg text-slate-800">Disclaimer</h3>
        <p className="text-sm text-slate-600">
          This Workplace Stress Scale is for self-assessment and informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing severe stress or mental health concerns, please consult with a qualified healthcare professional.
        </p>
      </div>

      <div className="text-center mt-8">
        <Button onClick={() => navigate('/assessments')}>Back to All Assessments</Button>
      </div>

    </motion.div>
  );
};

export default WorkplaceStressScoring;