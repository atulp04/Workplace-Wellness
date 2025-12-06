import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Heart, Zap, Users, Play, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { toast } from '@/components/ui/use-toast';

const interventionData = {
  'stress-management': {
    title: 'Stress Management',
    icon: Shield,
    color: 'from-blue-500 to-cyan-500',
    description: 'Learn to effectively manage and reduce workplace stress with these proven techniques.',
    activities: [
      { id: 'mindful-breathing', title: 'Mindful Breathing', duration: '5 min', details: 'Focus on your breath to calm your nervous system. Sit comfortably, close your eyes, and pay attention to the sensation of your breath entering and leaving your body.' },
      { id: 'progressive-relaxation', title: 'Progressive Muscle Relaxation', duration: '10 min', details: 'Systematically tense and relax different muscle groups to release physical tension. Start from your toes and work your way up to your head.' },
      { id: 'stress-reframing', title: 'Stress Reframing', duration: '7 min', details: 'Change your perspective on a stressful situation. Identify a stressor and try to find a potential positive outcome or learning opportunity from it.' },
    ]
  },
  'gratitude-appreciation': {
    title: 'Gratitude & Appreciation',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    description: 'Cultivate a positive mindset by focusing on the good things in your life and work.',
    activities: [
      { id: 'daily-gratitude', title: 'Three Good Things', duration: '5 min', details: 'At the end of your day, write down three things that went well and why. This helps shift your focus to positive experiences.' },
      { id: 'appreciation-letter', title: 'Appreciation Letter', duration: '15 min', details: 'Write a letter to someone you appreciate at work, expressing your gratitude for their help or support. You can choose to share it or not.' },
      { id: 'positive-reflection', title: 'Positive Work Reflection', duration: '5 min', details: 'Think about a recent positive interaction with a colleague. What made it positive? How did it make you feel?' },
    ]
  },
  'resilience-building': {
    title: 'Resilience Building',
    icon: Zap,
    color: 'from-purple-500 to-indigo-500',
    description: 'Strengthen your ability to bounce back from challenges and adversity.',
    activities: [
      { id: 'cognitive-restructuring', title: 'Cognitive Restructuring', duration: '10 min', details: 'Challenge negative thought patterns. Identify an automatic negative thought, examine the evidence for and against it, and create a more balanced thought.' },
      { id: 'goal-setting', title: 'Micro-Goal Setting', duration: '5 min', details: 'Break down a large task into small, manageable steps. Accomplishing these micro-goals builds momentum and a sense of efficacy.' },
      { id: 'self-compassion', title: 'Self-Compassion Break', duration: '5 min', details: 'Treat yourself with the same kindness you would offer a friend. Acknowledge your struggle, recognize that suffering is part of being human, and offer yourself words of comfort.' },
    ]
  },
  'team-connection': {
    title: 'Team Connection',
    icon: Users,
    color: 'from-green-500 to-emerald-500',
    description: 'Foster stronger, more positive relationships with your colleagues.',
    activities: [
      { id: 'active-listening', title: 'Active Listening Practice', duration: '10 min', details: 'In your next conversation, practice fully concentrating on what is being said rather than just passively hearing. Summarize what you heard to ensure understanding.' },
      { id: 'empathy-mapping', title: 'Empathy Mapping', duration: '15 min', details: 'Think about a colleague and try to understand their perspective. What might they be thinking, feeling, seeing, and hearing in a particular situation?' },
      { id: 'shared-success', title: 'Celebrating Shared Success', duration: '5 min', details: 'Take a moment to acknowledge a recent team achievement. Send a message to your team highlighting the success and individual contributions.' },
    ]
  }
};

const InterventionDetail = () => {
  const { category } = useParams();
  const data = interventionData[category];
  const [selectedActivity, setSelectedActivity] = useState(null);

  if (!data) {
    return <div>Category not found</div>;
  }

  const handleComplete = () => {
    toast({
      title: "🎉 Activity Completed!",
      description: `Great job on completing "${selectedActivity.title}"!`,
      duration: 3000,
    });
    setSelectedActivity(null);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="wellness-card p-8"
      >
        <Link to="/interventions" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to All Interventions
        </Link>
        <div className="flex items-center mb-4">
          <div className={`w-16 h-16 bg-gradient-to-r ${data.color} rounded-lg flex items-center justify-center mr-4`}>
            <data.icon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold gradient-text">{data.title}</h1>
            <p className="text-slate-600">{data.description}</p>
          </div>
        </div>
        <div className="mt-8 space-y-4">
          {data.activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="intervention-card p-4 flex items-center justify-between"
            >
              <div>
                <h3 className="font-bold text-slate-800">{activity.title}</h3>
                <p className="text-sm text-slate-600">{activity.duration}</p>
              </div>
              <Button onClick={() => setSelectedActivity(activity)}>
                <Play className="w-4 h-4 mr-2" />
                Start
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Dialog open={!!selectedActivity} onOpenChange={() => setSelectedActivity(null)}>
        <DialogContent className="sm:max-w-[425px] glass-effect">
          <DialogHeader>
            <DialogTitle className="gradient-text text-2xl">{selectedActivity?.title}</DialogTitle>
            <DialogDescription>
              {selectedActivity?.duration} Activity
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-slate-700">
            <p>{selectedActivity?.details}</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedActivity(null)}>Cancel</Button>
            <Button onClick={handleComplete} className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark as Complete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default InterventionDetail;