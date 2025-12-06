import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { ArrowLeft, ArrowRight, Timer } from 'lucide-react';

const allQuestions = [
  { id: 'q1', text: '1. In the last month, how often have you been upset because of something that happened unexpectedly at work?' },
  { id: 'q2', text: '2. In the last month, how often have you felt that you were unable to control important things related to your job?' },
  { id: 'q3', text: '3. In the last month, how often have you felt nervous and stressed about your work?' },
  { id: 'q4', text: '4. In the last month, how often have you felt confident about your ability to handle your work challenges?' },
  { id: 'q5', text: '5. In the last month, how often have you felt that things were going your way at work?' },
  { id: 'q6', text: '6. In the last month, how often have you felt overwhelmed by your workload?' },
  { id: 'q7', text: '7. In the last month, how often have you felt that you have too many demands placed on you at work?' },
  { id: 'q8', text: '8. In the last month, how often have you felt that your efforts at work are adequately recognized?' },
  { id: 'q9', text: '9. In the last month, how often have you experienced conflict with colleagues or managers?' },
  { id: 'q10', text: '10. In the last month, how often have you found it difficult to switch off from work during your personal time?' },
  { id: 'q11', text: '11. In the last month, how often have you felt clear about your job responsibilities and expectations?' },
  { id: 'q12', text: '12. In the last month, how often have you felt that you have sufficient resources (e.g., tools, information, support) to do your job effectively?' },
  { id: 'q13', text: '13. In the last month, how often have you worried about your job security or career progression?' },
  { id: 'q14', text: '14. In the last month, how often have you felt a lack of control over how you perform your daily tasks?' },
  { id: 'q15', text: '15. In the last month, how often have you felt a sense of accomplishment from your work?' },
];

const optionColors = [
  'bg-green-200/50 border-green-400 text-green-800',
  'bg-lime-200/50 border-lime-400 text-lime-800',
  'bg-yellow-200/50 border-yellow-400 text-yellow-800',
  'bg-orange-200/50 border-orange-400 text-orange-800',
  'bg-red-200/50 border-red-400 text-red-800',
];

const WorkplaceStressQuestions = ({ onComplete }) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState(1);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const timerRef = useRef(null);

  const handleSubmitRef = useRef();

  useEffect(() => {
    handleSubmitRef.current = () => {
      const finalAnswers = { ...answers };
      allQuestions.forEach(q => {
        if (!finalAnswers.hasOwnProperty(q.id)) {
          finalAnswers[q.id] = 2; // Default to "Sometimes" (value 2) if unanswered
        }
      });
      onComplete(finalAnswers);
      navigate('/assessments/stress/scoring');
    };
  }, [answers, onComplete, navigate]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timerRef.current);
          toast({
            title: "Time's Up!",
            description: "Auto-submitting your assessment.",
          });
          handleSubmitRef.current();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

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
    clearInterval(timerRef.current);
    handleSubmitRef.current();
  };

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction) => ({ zIndex: 0, x: direction < 0 ? '100%' : '-100%', opacity: 0 })
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="wellness-card p-8 flex flex-col"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Workplace Stress Scale</h1>
          <p className="text-slate-600">For each question, select the option that best describes your experience in the last month.</p>
        </div>
        <div className={`flex items-center font-bold p-2 rounded-lg ${timeLeft < 60 ? 'text-red-600 bg-red-100' : 'text-blue-600 bg-blue-100'}`}>
          <Timer className="mr-2 h-5 w-5" />
          <span>{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
        </div>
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
                      {['Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often'].map((option, value) => (
                        <div key={option}>
                          <RadioGroupItem value={value.toString()} id={`${question.id}-${option}`} className="sr-only" />
                          <Label 
                            htmlFor={`${question.id}-${option}`}
                            className={`cursor-pointer p-3 rounded-lg border-2 transition-all duration-200 ${answers[question.id] === value ? 'scale-110 shadow-lg' : 'opacity-80'} ${optionColors[value]}`}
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
            Complete Assessment & See Score
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default WorkplaceStressQuestions;