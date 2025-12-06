import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Target, Shield, Heart, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';

const assessmentData = {
  permah: {
    title: 'PERMAH Assessment',
    icon: Target,
    questions: [
      { q: 'In general, how often do you feel joyful?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'] },
      { q: 'How often do you become absorbed in what you are doing?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'] },
      { q: 'How often do you feel loved and supported by others?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'] },
      { q: 'To what extent do you feel your life has a purpose?', options: ['Not at all', 'Slightly', 'Moderately', 'Very', 'Extremely'] },
      { q: 'How often do you achieve the important goals you have set for yourself?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'] },
      { q: 'How would you rate your overall physical and mental health?', options: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'] },
    ]
  },
  stress: {
    title: 'Workplace Stress Scale',
    icon: Shield,
    questions: [
      { q: 'In the last month, how often have you been upset because of something that happened unexpectedly?', options: ['Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often'] },
      { q: 'In the last month, how often have you felt that you were unable to control the important things in your life?', options: ['Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often'] },
      { q: 'In the last month, how often have you felt nervous and stressed?', options: ['Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often'] },
      { q: 'In the last month, how often have you felt confident about your ability to handle your personal problems?', options: ['Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often'] },
      { q: 'In the last month, how often have you felt that things were going your way?', options: ['Never', 'Almost Never', 'Sometimes', 'Fairly Often', 'Very Often'] },
    ]
  },
  satisfaction: {
    title: 'Job Satisfaction Survey',
    icon: Heart,
    questions: [
      { q: 'Overall, I am satisfied with my job.', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
      { q: 'I feel valued and appreciated at work.', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
      { q: 'I have a good work-life balance.', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
      { q: 'I see opportunities for growth and development in my role.', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
      { q: 'I have good relationships with my colleagues.', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
    ]
  }
};

const AssessmentDetail = () => {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const data = assessmentData[assessmentId];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  if (!data) {
    return <div>Assessment not found</div>;
  }

  const handleAnswer = (value) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < data.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "✅ Assessment Submitted!",
      description: "Thank you for completing the assessment. Your results will be available in the Progress tab.",
      duration: 4000,
    });
    navigate('/progress');
  };

  const progressPercentage = ((currentQuestion + 1) / data.questions.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="wellness-card p-8"
    >
      <Link to="/assessments" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to All Assessments
      </Link>
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-4">
          <data.icon className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold gradient-text">{data.title}</h1>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isCompleted ? (
          <motion.div
            key="completion"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Assessment Complete!</h2>
            
            <div className="text-left bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="text-xl font-bold gradient-text mb-4">Understanding Your Well-being with PERMAH.</h3>
                <p className="text-slate-700 mb-4">You gave a sample assessment of Understanding Your Well-being at Workplace. At YourSuccessCoach, we believe in supporting your holistic well-being. A powerful framework for understanding and enhancing well-being is the PERMAH model.</p>
                <p className="text-slate-700 mb-4">PERMAH outlines six key pillars that contribute to a flourishing life, especially in the workplace:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-600 mb-4">
                    <li><span className="font-semibold">Positive Emotions:</span> Experiencing joy, contentment, and hope.</li>
                    <li><span className="font-semibold">Engagement:</span> Being absorbed and interested in your work.</li>
                    <li><span className="font-semibold">Relationships:</span> Fostering strong, supportive connections with others.</li>
                    <li><span className="font-semibold">Meaning:</span> Finding purpose and value in what you do.</li>
                    <li><span className="font-semibold">Accomplishment:</span> Achieving goals and making progress.</li>
                    <li><span className="font-semibold">Health:</span> Maintaining physical and mental vitality.</li>
                </ul>
                <p className="text-slate-700 mb-4">To help you gain insights into your own well-being across these vital areas, we highly recommend taking the official PERMAH Wellbeing Survey. This free, confidential tool has been designed by experts to help you measure, understand, and care for your well-being.</p>
                <p className="text-slate-700 font-semibold">
                    Take the Official PERMAH Survey Here: 
                    <a href="https://www.michellemcquaid.com/permah-workplace-survey/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
                        https://www.michellemcquaid.com/permah-workplace-survey/
                    </a>
                </p>
            </div>
            
            <Button onClick={handleSubmit} className="bg-gradient-to-r from-blue-500 to-purple-500 text-white mt-8">
              View My Progress
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-slate-600 my-4">Please answer the following questions honestly.</p>
            <div className="my-8">
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                ></motion.div>
              </div>
              <p className="text-center text-sm text-slate-600 mb-6">Question {currentQuestion + 1} of {data.questions.length}</p>
              <h3 className="text-xl font-semibold text-center text-slate-800">{data.questions[currentQuestion].q}</h3>
            </div>

            <RadioGroup onValueChange={handleAnswer} className="my-8 space-y-3 max-w-md mx-auto">
              {data.questions[currentQuestion].options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200">
                  <RadioGroupItem value={option} id={`q${currentQuestion}-o${index}`} />
                  <Label htmlFor={`q${currentQuestion}-o${index}`} className="flex-1 cursor-pointer text-slate-700">{option}</Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-center mt-8">
              <Button onClick={handleNext} disabled={!answers[currentQuestion]} size="lg">
                {currentQuestion < data.questions.length - 1 ? 'Next Question' : 'Finish Assessment'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AssessmentDetail;