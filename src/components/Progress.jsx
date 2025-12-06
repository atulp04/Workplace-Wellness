import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Award, 
  Calendar,
  Zap,
  Smile, Meh, Frown, Laugh, Angry
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const moods = [
  { name: 'Joyful', icon: Laugh, color: '#22c55e', value: 5 },
  { name: 'Content', icon: Smile, color: '#84cc16', value: 4 },
  { name: 'Neutral', icon: Meh, color: '#eab308', value: 3 },
  { name: 'Sad', icon: Frown, color: '#3b82f6', value: 2 },
  { name: 'Frustrated', icon: Angry, color: '#ef4444', value: 1 },
];

const MoodTrendChart = ({ moodLog }) => {
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const data = last30Days.map(date => {
    const entry = moodLog.find(log => log.date === date);
    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: entry ? entry.value : 0,
      note: entry ? entry.note : '',
      mood: entry ? entry.mood : 'No Entry'
    };
  });
  
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      if (data.mood === 'No Entry') return null;
      
      const moodInfo = moods.find(m => m.name === data.mood);
      return (
        <div className="bg-white/80 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="font-bold text-slate-700">{label}</p>
          <div className="flex items-center mt-1">
            {moodInfo && <moodInfo.icon className={`w-5 h-5 mr-2`} style={{color: moodInfo.color}} />}
            <p className="text-sm text-slate-600">{data.mood}</p>
          </div>
          {data.note && <p className="text-xs text-slate-500 mt-1 italic">"{data.note}"</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-4">Your Monthly Mood Trend</h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis hide={true} domain={[0, 5]}/>
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(128, 128, 128, 0.1)' }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => {
                  const moodInfo = moods.find(m => m.name === entry.mood);
                  const color = moodInfo ? moodInfo.color : '#e2e8f0';
                  return <Cell key={`cell-${index}`} fill={color} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};


const Progress = ({ completedInterventions, moodLog }) => (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="wellness-card p-8"
      >
        <h2 className="text-3xl font-bold gradient-text mb-2">Your Progress Journey</h2>
        <p className="text-slate-600 mb-6">Track your well-being improvements over time</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Days Active', value: '28', icon: Calendar, color: 'from-blue-500 to-cyan-500' },
            { label: 'Interventions Completed', value: completedInterventions.toString(), icon: Brain, color: 'from-purple-500 to-indigo-500' },
            { label: 'Badges Earned', value: '7', icon: Award, color: 'from-yellow-500 to-orange-500' },
            { label: 'Streak Days', value: '12', icon: Zap, color: 'from-green-500 to-emerald-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-gradient-to-br from-white/90 to-white/70 rounded-xl border border-white/30 shadow-lg"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <MoodTrendChart moodLog={moodLog} />
        
      </motion.div>
    </div>
  );

  export default Progress;