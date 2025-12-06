import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const WorkplaceStressIntro = () => {
  const navigate = useNavigate();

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
      
      <h1 className="text-3xl font-bold gradient-text mb-4">Workplace Stress Scale</h1>
      
      <p className="text-slate-700 mb-6">
        This assessment is designed to help you evaluate your current stress levels in the workplace and identify potential key stressors. Please answer each question based on your experiences <strong>in the last month</strong>.
      </p>
      
      <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-800 p-4 rounded-r-lg mb-8">
        <h2 className="font-bold mb-2">Automated Scoring</h2>
        <p>Your results will be automatically calculated and displayed immediately after you complete the questions.</p>
      </div>

      <Button size="lg" onClick={() => navigate('/assessments/stress/questions')}>
        Start Assessment
      </Button>
    </motion.div>
  );
};

export default WorkplaceStressIntro;