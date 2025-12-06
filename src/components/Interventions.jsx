import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Brain, 
  Users, 
  Zap,
  Shield,
  Star,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const interventionCategories = [
    {
      id: 'stress-management',
      title: 'Stress Management',
      description: 'Evidence-based techniques to reduce workplace stress',
      icon: Shield,
      color: 'from-blue-500 to-cyan-500',
      interventions: ['Mindful Breathing', 'Progressive Relaxation', 'Stress Reframing']
    },
    {
      id: 'gratitude-appreciation',
      title: 'Gratitude & Appreciation',
      description: 'Build positive emotions and workplace satisfaction',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      interventions: ['Daily Gratitude', 'Appreciation Letters', 'Positive Reflection']
    },
    {
      id: 'resilience-building',
      title: 'Resilience Building',
      description: 'Develop mental toughness and adaptability',
      icon: Zap,
      color: 'from-purple-500 to-indigo-500',
      interventions: ['Cognitive Restructuring', 'Goal Setting', 'Self-Compassion']
    },
    {
      id: 'team-connection',
      title: 'Team Connection',
      description: 'Strengthen workplace relationships and collaboration',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
      interventions: ['Team Building', 'Active Listening', 'Empathy Training']
    }
  ];

const Interventions = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="wellness-card p-8"
      >
        <h2 className="text-3xl font-bold gradient-text mb-2">Positive Psychology Interventions</h2>
        <p className="text-slate-600 mb-6">Evidence-based activities designed to boost your workplace well-being</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interventionCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="intervention-card p-6 flex flex-col"
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{category.title}</h3>
                  <p className="text-sm text-slate-600">{category.description}</p>
                </div>
              </div>
              
              <div className="space-y-2 flex-grow">
                {category.interventions.map((intervention, idx) => (
                  <div key={idx} className="flex items-center text-sm text-slate-700">
                    <Star className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                    {intervention}
                  </div>
                ))}
              </div>
              
              <Button asChild className="w-full mt-4 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800">
                <Link to={`/interventions/${category.id}`}>
                  Explore Activities <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  export default Interventions;