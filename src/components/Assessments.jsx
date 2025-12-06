import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, ClipboardCheck, Heart, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/use-toast';

const AssessmentCard = ({ icon, title, description, time, onClick, isStressScale = false }) => (
  <motion.div
    whileHover={{ y: -5, scale: 1.02 }}
    className="wellness-card p-6 flex flex-col text-center items-center cursor-pointer"
    onClick={onClick}
  >
    <div className="p-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full inline-block mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600 flex-grow mb-4">{description}</p>
    <div className="flex items-center text-sm text-slate-500 mb-4">
      <Clock className="w-4 h-4 mr-2" />
      <span>{time}</span>
    </div>
    <Button>{'Take Assessment'}</Button>
  </motion.div>
);

const PERMAHDialog = ({ children }) => {
  const navigate = useNavigate();

  const handleStartPERMAH = () => {
    toast({
      title: "Starting PERMAH Assessment",
      description: "Please answer the following questions honestly.",
    });
    navigate('/assessments/permah');
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>PERMAH Wellbeing Survey</DialogTitle>
          <DialogDescription>
            This is a sample assessment to introduce you to the PERMAH model. For a comprehensive analysis, we recommend the official survey.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={handleStartPERMAH}>Start Sample Assessment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const Assessments = () => {
  const navigate = useNavigate();

  const assessments = [
    {
      icon: <ClipboardCheck className="w-8 h-8 text-white" />,
      title: 'PERMAH Assessment',
      description: 'Measure your positive emotions, engagement, relationships, meaning, accomplishment and health.',
      time: '10 min',
      isDialog: true,
    },
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: 'Workplace Stress Scale',
      description: 'Evaluate your current stress levels and identify key stressors.',
      time: '5 min',
      onClick: () => navigate('/assessments/stress/intro'),
    },
    {
      icon: <Heart className="w-8 h-8 text-white" />,
      title: 'Job Satisfaction Survey',
      description: 'Assess your overall satisfaction with your work environment.',
      time: '8 min',
      onClick: () => navigate('/assessments/satisfaction/intro'),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold gradient-text mb-4">Well-being Assessments</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Track your progress with scientifically validated assessments
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {assessments.map((assessment, index) => {
          const card = (
            <AssessmentCard
              key={index}
              icon={assessment.icon}
              title={assessment.title}
              description={assessment.description}
              time={assessment.time}
              onClick={assessment.onClick}
            />
          );
          if (assessment.isDialog) {
            return <PERMAHDialog key={index}>{card}</PERMAHDialog>;
          }
          return card;
        })}
      </div>
    </motion.div>
  );
};

export default Assessments;