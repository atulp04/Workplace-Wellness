import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const negativeQuestions = ['q6'];

const interpretationLevels = [
    { range: '15 - 29', level: 'Actively Dissatisfied', description: 'This score suggests a high level of dissatisfaction. Employees may be experiencing significant issues with their role, compensation, work environment, or management. Urgent attention and comprehensive changes are likely needed to improve morale and retention.', colorClass: '#ef4444' },
    { range: '30 - 44', level: 'Partially Satisfied', description: 'While not entirely dissatisfied, this score indicates that employees have notable concerns or unmet expectations. There are specific areas within the job or work environment that are causing dissatisfaction and should be identified and addressed to prevent further decline.', colorClass: '#f97316' },
    { range: '45 - 59', level: 'Moderately Satisfied', description: 'This is a healthy and common range, indicating that employees are generally satisfied with their jobs. While there might be minor areas for enhancement, the overall work environment is positive and supportive. Focus should be on maintaining this positive atmosphere and continuously seeking small improvements.', colorClass: '#facc15' },
    { range: '60 - 74', level: 'Highly Satisfied', description: 'This score reflects a high level of job satisfaction. Employees feel valued, engaged, and are likely thriving in their roles and the organizational culture. This indicates strong leadership, a positive work environment, and effective support systems.', colorClass: '#84cc16' },
    { range: '75', level: 'Exceptionally Satisfied', description: 'Achieving this score is rare and signifies an exceptionally high level of satisfaction across all aspects of the job. This organization is likely a benchmark for employee well-being and engagement, fostering an environment where employees feel completely fulfilled and highly committed.', colorClass: '#22c55e' },
];

const InterpretationLevel = ({ range, level, description, colorClass, isHighlighted }) => (
    <div className={`mb-4 p-4 rounded-lg border-l-4 transition-all duration-500 ${isHighlighted ? 'shadow-lg scale-105' : 'bg-slate-50'}`} style={{ borderColor: colorClass }}>
        <p className="font-bold text-slate-800">{range} Points: <span className="font-extrabold" style={{ color: colorClass }}>{level}</span></p>
        <p className="text-slate-600">{description}</p>
    </div>
);

const JobSatisfactionScoring = ({ answers }) => {
  const navigate = useNavigate();

  const { totalScore, userInterpretation } = useMemo(() => {
    if (!answers) return { totalScore: null, userInterpretation: null };

    let score = 0;
    Object.entries(answers).forEach(([questionId, value]) => {
      if (negativeQuestions.includes(questionId)) {
        score += (6 - value);
      } else {
        score += value;
      }
    });

    const interpretation = interpretationLevels.find(level => {
        if (level.range.includes(' - ')) {
            const [min, max] = level.range.split(' - ').map(Number);
            return score >= min && score <= max;
        }
        return score === Number(level.range);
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
        <p className="text-slate-600 mb-6">Please complete the survey first to see your score.</p>
        <Button onClick={() => navigate('/assessments/satisfaction/intro')}>Take Survey</Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="wellness-card p-8"
    >
      <h1 className="text-3xl font-bold gradient-text mb-4">Your Job Satisfaction Results</h1>
      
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
        <h3 className="text-xl font-bold text-slate-800 mb-4">Your Satisfaction Level Interpretation:</h3>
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
          This Job Satisfaction Survey is designed for organizational assessment and informational purposes only. It is not a substitute for professional human resources consultation or in-depth organizational analysis. While it provides valuable insights, individual results should be considered within the broader context of organizational dynamics.
        </p>
      </div>

      <div className="text-center mt-8">
        <Button onClick={() => navigate('/assessments')}>Back to All Assessments</Button>
      </div>

    </motion.div>
  );
};

export default JobSatisfactionScoring;