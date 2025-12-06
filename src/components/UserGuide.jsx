import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, BarChart3, Brain, Target, TrendingUp, Users, HelpCircle } from 'lucide-react';

const UserGuide = () => {
  const sections = [
    {
      icon: BarChart3,
      title: 'Dashboard',
      content: 'Your central hub for well-being. Get a quick overview of your metrics, see recent activities, and access quick actions to start your day on a positive note.'
    },
    {
      icon: Brain,
      title: 'Interventions',
      content: 'Explore a library of positive psychology interventions. These are short, evidence-based activities designed to improve your mood, reduce stress, and build resilience.'
    },
    {
      icon: Target,
      title: 'Assessments',
      content: 'Take scientifically validated assessments to measure your well-being. Track your scores over time to see your progress and identify areas for growth.'
    },
    {
      icon: TrendingUp,
      title: 'Progress',
      content: 'Visualize your journey! This section shows your trends, streaks, and achievements. Celebrate your milestones and stay motivated.'
    },
    {
      icon: Users,
      title: 'Community',
      content: 'Connect with your colleagues in a supportive environment. Join discussion groups, share experiences, and learn from others on a similar path.'
    },
    {
      icon: HelpCircle,
      title: 'Getting Help',
      content: 'If you have any questions or need technical support, please reach out through the "Contact Us" section in the footer. We are here to help you succeed!'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="wellness-card p-8"
    >
      <div className="flex items-center mb-6">
        <BookOpen className="w-10 h-10 mr-4 text-purple-600" />
        <div>
          <h1 className="text-3xl font-bold gradient-text">User's Guide</h1>
          <p className="text-slate-600">Welcome to the Workplace Well-being Navigator!</p>
        </div>
      </div>
      <p className="mb-8 text-slate-700">
        This guide will help you get the most out of the platform. Our goal is to provide you with the tools and resources to enhance your well-being, manage stress, and thrive in your workplace.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="intervention-card p-6"
          >
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-lg flex items-center justify-center mr-4">
                <section.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">{section.title}</h2>
            </div>
            <p className="text-slate-600 text-sm">{section.content}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default UserGuide;