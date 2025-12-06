import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const allQuestions = [
  { id: 'q1', text: '1. I am satisfied with my current job responsibilities.' },
  { id: 'q2', text: '2. I feel adequately compensated for my work.' },
  { id: 'q3', text: '3. I have opportunities for growth and development in my role.' },
  { id: 'q4', text: '4. My ideas and opinions are valued by my team and management.' },
  { id: 'q5', text: '5. I feel a sense of accomplishment from my daily tasks.' },
  { id: 'q6', text: '6. The workload I have is reasonable and manageable.' },
  { id: 'q7', text: '7. I have a good relationship with my direct manager/supervisor.' },
  { id: 'q8', text: '8. I feel respected and supported by my colleagues.' },
  { id: 'q9', text: '9. The company\'s values align with my personal values.' },
  { id: 'q10', text: '10. I receive constructive feedback that helps me improve.' },
  { id: 'q11', text: '11. I have the necessary resources and tools to perform my job effectively.' },
  { id: 'q12', text: '12. I feel a sense of belonging within my team/organization.' },
  { id: 'q13', text: '13. My work-life balance is healthy and sustainable.' },
  { id: 'q14', text: '14. I would recommend this organization as a great place to work.' },
  { id: 'q15', text: '15. Overall, I am satisfied with my job.' },
];

const optionColors = [
    'bg-red-200/50 border-red-400 text-red-800',
    'bg-orange-200/50 border-orange-400 text-orange-800',
    'bg-yellow-200/50 border-yellow-400 text-yellow-800',
    'bg-lime-200/50 border-lime-400 text-lime-800',
    'bg-green-200/50 border-green-400 text-green-800',
];

const JobSatisfactionQuestions = ({ onComplete }) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState(1);

  const questionsPerPage = 3;
  const totalPages = Math.ceil(allQuestions.length / questionsPerPage);
  const currentQuestions = allQuestions.slice(
    currentPage * questionsPerPage,
    (currentPage + 1) * questionsPerPage
  );

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: parseInt(value, 10) }));
  };

  const handleNext = () => {
    const allAnswered = currentQuestions.every(q => answers.hasOwnProperty(q.id));
    if (!allAnswered) {
      toast({
        title: "Incomplete",
        description: "Please answer all questions on this page.",
        variant: "destructive",
      });
      return;
    }
    setDirection(1);
    setCurrentPage(prev => prev + 1);
  };

  const handleBack = () => {
    setDirection(-1);
    setCurrentPage(prev => prev - 1);
  };

  const handleSubmit = () => {
    const allAnswered = currentQuestions.every(q => answers.hasOwnProperty(q.id));
    if (!allAnswered) {
      toast({
        title: "Incomplete",
        description: "Please answer all questions on this page.",
        variant: "destructive",
      });
      return;
    }
    onComplete(answers);
    navigate('/assessments/satisfaction/scoring');
  };

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction) => ({ zIndex: 0, x: direction < 0 ? '100%' : '-100%', opacity: 0 })
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="wellness-card p-8 flex flex-col"
    >
      <div className="mb-4">
        <h1 className="text-3xl font-bold gradient-text mb-2">Job Satisfaction Survey</h1>
        <p className="text-slate-600">Please answer each question honestly based on your current experience.</p>
      </div>
      
      <div className="relative flex-grow min-h-[480px]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
            className="absolute w-full"
          >
            <div className="space-y-10">
              {currentQuestions.map((question) => (
                <div key={question.id}>
                  <Label className="text-base text-slate-800 mb-4 block font-semibold">{question.text}</Label>
                  <RadioGroup 
                    name={question.id} 
                    required
                    value={answers[question.id]?.toString()}
                    onValueChange={(value) => handleAnswerChange(question.id, value)}
                  >
                    <div className="flex flex-wrap gap-4">
                      {['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'].map((option, value) => (
                        <div key={option}>
                           <RadioGroupItem value={(value + 1).toString()} id={`${question.id}-${option}`} className="sr-only" />
                           <Label 
                            htmlFor={`${question.id}-${option}`}
                            className={`cursor-pointer p-3 rounded-lg border-2 transition-all duration-200 ${answers[question.id] === (value + 1) ? 'scale-110 shadow-lg' : 'opacity-80'} ${optionColors[value]}`}
                          >
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-center pt-4 mt-auto">
        <Button variant="outline" onClick={handleBack} disabled={currentPage === 0}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        
        <div className="text-sm text-slate-500">
          Page {currentPage + 1} of {totalPages}
        </div>

        {currentPage < totalPages - 1 ? (
          <Button onClick={handleNext}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} size="lg" className="bg-green-500 hover:bg-green-600">
            Complete Survey & See Score
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default JobSatisfactionQuestions;