import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LineChart, Line, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { 
  Smile, Meh, Frown, Laugh, Angry,
  TrendingUp, Lightbulb, Calendar, ChevronDown,
  Heart, Shield, Brain, Users, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import {
  Tooltip as ShadTooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import GratitudeReflections from '@/components/interventions/GratitudeReflections';
import MindfulBreathing from '@/components/interventions/MindfulBreathing';
import GoalSetting from '@/components/interventions/GoalSetting';
import Achievements from '@/components/Achievements';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { useNavigate } from 'react-router-dom';

const generateDummyData = (length = 7) => {
  return Array.from({ length }, (_, i) => ({
    day: `Day ${i + 1}`,
    stress: Math.floor(Math.random() * 40) + 10,
    satisfaction: Math.floor(Math.random() * 30) + 45,
  }));
};

const getPersonalizedTip = (metric, value) => {
  if (!value) return "Complete an assessment to get personalized insights.";
  if (metric === 'Stress') {
    if (value > 30) return "High stress detected. Try a 5-minute breathing session today.";
    return "Stress levels look good. Keep up the great work!";
  }
  if (metric === 'Satisfaction') {
    if (value < 45) return "Feeling unsatisfied? List three things you appreciated at work today.";
    return "Great job satisfaction! What made today a good day?";
  }
  return "Keep monitoring your well-being to get personalized insights.";
};

const MetricCard = ({ metric, value, data, color }) => {
  const tip = getPersonalizedTip(metric, value);

  return (
    <motion.div 
      className="wellness-card p-4 flex flex-col"
      whileHover={{ y: -5 }}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-slate-700">{metric}</h3>
        <span className={`text-2xl font-bold ${color}`}>{value || 'N/A'}</span>
      </div>
      <div className="h-20 w-full mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -30, bottom: 5 }}>
            <Line type="monotone" dataKey={metric.toLowerCase()} stroke={color.replace('text-', '')} strokeWidth={2} dot={false} />
            <YAxis domain={['dataMin - 10', 'dataMax + 10']} hide={true} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid #ccc',
                borderRadius: '8px',
                backdropFilter: 'blur(5px)',
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="text-xs text-slate-500 flex items-center mt-auto">
        <Lightbulb className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" />
        <p className="flex-1">{tip}</p>
      </div>
    </motion.div>
  );
};

const moods = [
  { name: 'Joyful', icon: Laugh, color: 'text-green-500', value: 5 },
  { name: 'Content', icon: Smile, color: 'text-lime-500', value: 4 },
  { name: 'Neutral', icon: Meh, color: 'text-yellow-500', value: 3 },
  { name: 'Sad', icon: Frown, color: 'text-blue-500', value: 2 },
  { name: 'Frustrated', icon: Angry, color: 'text-red-500', value: 1 },
];

const DailyEmotionTracker = ({ onMoodLogUpdate }) => {
  const [moodLog, setMoodLog] = useState([]);
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const storedLog = JSON.parse(localStorage.getItem('moodLog') || '[]');
    setMoodLog(storedLog);
    const today = new Date().toISOString().split('T')[0];
    const todaysEntry = storedLog.find(entry => entry.date === today);
    if (todaysEntry) {
      setSelectedMood(moods.find(m => m.name === todaysEntry.mood));
      setNote(todaysEntry.note || '');
      setIsSaved(true);
    }
  }, []);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setIsSaved(false);
  };
  
  const handleNoteChange = (e) => {
    setNote(e.target.value);
    setIsSaved(false);
  };

  const handleSave = () => {
    if (!selectedMood) {
      toast({
        title: "Select a mood",
        description: "Please select a mood before saving.",
        variant: "destructive",
      });
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    const newEntry = { mood: selectedMood.name, value: selectedMood.value, date: today, note };
    
    const updatedLog = [...moodLog.filter(entry => entry.date !== today), newEntry];
    setMoodLog(updatedLog);
    onMoodLogUpdate(updatedLog);
    setIsSaved(true);
    
    toast({
      title: "Mood Logged!",
      description: `You've logged your mood as ${selectedMood.name}.`,
    });
  };

  const moodData = moodLog.map(entry => ({
    date: entry.date,
    value: entry.value,
  })).slice(-30);

  return (
    <motion.div className="wellness-card p-4 flex flex-col h-full">
      <h3 className="font-bold text-slate-700 mb-3 text-base md:text-lg">How are you feeling today?</h3>
      <div className="flex justify-around mb-4">
        <TooltipProvider>
          {moods.map(mood => (
            <ShadTooltip key={mood.name}>
              <TooltipTrigger asChild>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleMoodSelect(mood)}>
                  <mood.icon className={`w-7 h-7 sm:w-8 sm:h-8 transition-all duration-200 ${selectedMood?.name === mood.name ? mood.color + ' scale-125' : 'text-slate-400 hover:' + mood.color}`} />
                </motion.button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{mood.name}</p>
              </TooltipContent>
            </ShadTooltip>
          ))}
        </TooltipProvider>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input 
          placeholder="Add a note..."
          value={note}
          onChange={handleNoteChange}
          className="text-sm flex-grow"
        />
        <Button onClick={handleSave} size="sm" disabled={isSaved} className="w-full sm:w-auto">
          {isSaved ? 'Saved' : 'Save'}
        </Button>
      </div>
      {moodData.length > 1 && (
        <div className="mt-4 flex-grow flex flex-col min-h-[100px]">
          <h4 className="text-sm font-semibold text-slate-600 mb-2">Your Mood Trend</h4>
          <div className="flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke="#8884d8" fillOpacity={1} fill="url(#moodGradient)" />
                <YAxis domain={[0, 6]} hide={true} />
                <Tooltip 
                  formatter={(value) => [moods.find(m => m.value === value)?.name, 'Mood']}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                    backdropFilter: 'blur(5px)',
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const SuggestionCard = ({ icon, title, subtitle, colorClass, onClick }) => (
  <motion.div
    whileHover={{ y: -5, scale: 1.02 }}
    className={`h-full p-4 rounded-xl flex flex-col items-center text-center cursor-pointer shadow-lg hover:shadow-xl transition-all ${colorClass}`}
    onClick={onClick}
  >
    <div className="mb-2">{icon}</div>
    <p className="font-bold text-sm">{title}</p>
    <p className="text-xs">{subtitle}</p>
  </motion.div>
);

const getSuggestions = (scores) => {
  const suggestions = [];
  const { stress, satisfaction } = scores;

  if (stress) {
    if (stress >= 12 && stress <= 23) suggestions.push({ id: 's1', icon: <TrendingUp className="w-6 h-6 text-blue-800" />, title: '5-Min Gratitude', subtitle: 'Boost Positivity', color: 'bg-blue-100 text-blue-900', action: 'gratitude' });
    if (stress >= 24 && stress <= 35) suggestions.push({ id: 's2', icon: <Brain className="w-6 h-6 text-purple-800" />, title: 'Mindful Breathing', subtitle: 'Reduce Stress', color: 'bg-purple-100 text-purple-900', action: 'breathing' });
    if (stress >= 36 && stress <= 47) suggestions.push({ id: 's3', icon: <Users className="w-6 h-6 text-orange-800" />, title: 'Stress Relief Plan', subtitle: "You're Not Alone", color: 'bg-orange-100 text-orange-900' });
    if (stress >= 48 && stress <= 60) suggestions.push({ id: 's4', icon: <Shield className="w-6 h-6 text-red-800" />, title: 'Crisis Recovery Tips', subtitle: 'Take Action Now', color: 'bg-red-100 text-red-900' });
  }

  if (satisfaction) {
    if (satisfaction >= 15 && satisfaction <= 29) suggestions.push({ id: 'j1', icon: <Lightbulb className="w-6 h-6 text-red-800" />, title: 'Reclaim Motivation', subtitle: 'Room for Change', color: 'bg-red-100 text-red-900' });
    if (satisfaction >= 30 && satisfaction <= 44) suggestions.push({ id: 'j2', icon: <Brain className="w-6 h-6 text-yellow-800" />, title: 'Work Reflection Prompt', subtitle: 'Define Priorities', color: 'bg-yellow-100 text-yellow-900' });
    if (satisfaction >= 45 && satisfaction <= 59) suggestions.push({ id: 'j3', icon: <TrendingUp className="w-6 h-6 text-green-800" />, title: 'Goal Setting', subtitle: 'Increase Focus', color: 'bg-green-100 text-green-900', action: 'goal-setting' });
    if (satisfaction >= 60 && satisfaction <= 74) suggestions.push({ id: 'j4', icon: <Award className="w-6 h-6 text-teal-800" />, title: 'Support a Colleague', subtitle: 'Lead by Example', color: 'bg-teal-100 text-teal-900' });
  }
  
  if (suggestions.length === 0) {
    return [
      { id: 'd1', icon: <TrendingUp className="w-6 h-6 text-blue-800" />, title: '5-Min Gratitude', subtitle: 'Boost Positivity', color: 'bg-blue-100 text-blue-900', action: 'gratitude' },
      { id: 'd2', icon: <Brain className="w-6 h-6 text-purple-800" />, title: 'Mindful Breathing', subtitle: 'Reduce Stress', color: 'bg-purple-100 text-purple-900', action: 'breathing' },
      { id: 'd3', icon: <Lightbulb className="w-6 h-6 text-green-800" />, title: 'Goal Setting', subtitle: 'Increase Focus', color: 'bg-green-100 text-green-900', action: 'goal-setting' },
    ];
  }

  return suggestions.slice(0, 3);
};

const Dashboard = ({ scores, handleFeatureClick, onMoodLogUpdate }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [isGratitudeOpen, setIsGratitudeOpen] = useState(false);
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const [isGoalSettingOpen, setIsGoalSettingOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [dailyCompletions, setDailyCompletions] = useState({
    gratitude: false,
    breathing: false,
    goals: false,
  });

  useEffect(() => {
    setData(generateDummyData());
    fetchDailyCompletions();
  }, [user]);

  const fetchDailyCompletions = async () => {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];
    
    const { data: gratitudeData } = await supabase.from('gratitude_log').select('id').eq('user_id', user.id).eq('completed_at', today).limit(1);
    const { data: breathingData } = await supabase.from('mindfulness_log').select('id').eq('user_id', user.id).gte('completed_at', `${today}T00:00:00.000Z`).limit(1);
    const { data: goalData } = await supabase.from('goal_setting_log').select('id').eq('user_id', user.id).gte('created_at', `${today}T00:00:00.000Z`).limit(1);

    const completions = {
      gratitude: !!gratitudeData?.length,
      breathing: !!breathingData?.length,
      goals: !!goalData?.length,
    }
    setDailyCompletions(completions);

    if (completions.gratitude && completions.breathing && completions.goals) {
      toast({
        title: "🌟 Wellbeing Journey Complete!",
        description: "You've completed all suggested activities for today. Amazing job!",
        duration: 5000,
      });
    }
  };

  const wellbeingMetrics = [
    { label: 'Stress', value: scores.stress, color: 'text-red-500' },
    { label: 'Satisfaction', value: scores.satisfaction, color: 'text-green-600' },
  ];

  const suggestions = useMemo(() => getSuggestions(scores), [scores]);

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.action === 'gratitude') {
      setIsGratitudeOpen(true);
    } else if (suggestion.action === 'breathing') {
      setIsBreathingOpen(true);
    } else if (suggestion.action === 'goal-setting') {
      setIsGoalSettingOpen(true);
    } else {
      handleFeatureClick('start-intervention');
    }
  };

  const onInterventionComplete = (type) => {
    const updatedCompletions = { ...dailyCompletions, [type]: true };
    setDailyCompletions(updatedCompletions);

    const allComplete = Object.values(updatedCompletions).every(Boolean);
    if(allComplete) {
       toast({
        title: "🌟 Wellbeing Journey Complete!",
        description: "You've completed all suggested activities for today. Amazing job!",
        duration: 5000,
      });
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Your Dashboard</h1>
          <p className="text-slate-600 text-sm sm:text-base">Welcome back! Here's your daily snapshot.</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-center">
            <Button size="sm" variant="outline" onClick={() => setIsAchievementsOpen(true)}>
                <Award className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Achievements</span>
            </Button>
            <Button size="sm" variant="outline" onClick={() => navigate('/reports')}>
              <Calendar className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">View Report</span>
            </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {wellbeingMetrics.map((metric) => (
            <MetricCard 
              key={metric.label}
              metric={metric.label}
              value={metric.value}
              data={data}
              color={metric.color}
            />
          ))}
        </div>
        <div className="lg:row-span-1 min-h-[300px] sm:min-h-0">
          <DailyEmotionTracker onMoodLogUpdate={onMoodLogUpdate} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="wellness-card p-4 sm:p-6"
      >
        <h3 className="text-lg sm:text-xl font-bold mb-4 text-slate-800">Suggested For You</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {suggestions.map(s => (
            <SuggestionCard 
              key={s.id}
              icon={s.icon}
              title={s.title}
              subtitle={s.subtitle}
              colorClass={s.color}
              onClick={() => handleSuggestionClick(s)}
            />
          ))}
        </div>
      </motion.div>
      <GratitudeReflections open={isGratitudeOpen} onOpenChange={setIsGratitudeOpen} onComplete={() => onInterventionComplete('gratitude')} />
      <MindfulBreathing open={isBreathingOpen} onOpenChange={setIsBreathingOpen} onComplete={() => onInterventionComplete('breathing')} />
      <GoalSetting open={isGoalSettingOpen} onOpenChange={setIsGoalSettingOpen} onComplete={() => onInterventionComplete('goals')} />
      <Achievements open={isAchievementsOpen} onOpenChange={setIsAchievementsOpen} />
    </div>
  );
};

export default Dashboard;