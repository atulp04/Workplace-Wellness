import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from '@/components/ui/use-toast';
import { Award, Flame, Wind, Target, BarChart, Check } from 'lucide-react';

const BadgeCard = ({ icon, title, description, earned, color }) => (
    <motion.div 
        className={`p-4 rounded-xl border flex items-center gap-4 transition-all ${earned ? `${color} shadow-lg` : 'bg-slate-100/70 border-slate-200/80 text-slate-500'}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: earned ? 1.05 : 1 }}
    >
        <div className={`p-3 rounded-full ${earned ? 'bg-white/50' : 'bg-slate-200/80'}`}>
            {React.cloneElement(icon, { className: `w-6 h-6 ${earned ? '' : 'text-slate-400'}` })}
        </div>
        <div>
            <h4 className={`font-bold ${earned ? 'text-white' : 'text-slate-800'}`}>{title}</h4>
            <p className={`text-sm ${earned ? 'text-white/90' : 'text-slate-500'}`}>{description}</p>
        </div>
        {earned && <Check className="w-6 h-6 text-white ml-auto" />}
    </motion.div>
);

const Achievements = ({ open, onOpenChange }) => {
    const { user } = useAuth();
    const { toast } = useToast();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        gratitudeCompletions: 0,
        gratitudeStreak: 0,
        mindfulnessCompletions: 0,
        mindfulnessWeekly: 0,
        goalInteractions: 0,
    });

    const fetchData = useCallback(async () => {
        if (!user) return;
        setLoading(true);

        const today = new Date();
        const oneWeekAgo = new Date(today);
        oneWeekAgo.setDate(today.getDate() - 7);

        const [
            { data: gratitudeData, error: gratitudeError },
            { data: mindfulnessData, error: mindfulnessError },
            { data: goalData, error: goalError },
        ] = await Promise.all([
            supabase.from('gratitude_log').select('completed_at').eq('user_id', user.id).order('completed_at', { ascending: false }),
            supabase.from('mindfulness_log').select('completed_at').eq('user_id', user.id),
            supabase.from('goal_setting_log').select('id').eq('user_id', user.id)
        ]);
        
        if (gratitudeError || mindfulnessError || goalError) {
            toast({ variant: 'destructive', title: 'Error fetching achievements', description: 'Could not load all achievement data.' });
            setLoading(false);
            return;
        }

        // Gratitude Streak Calculation
        let currentStreak = 0;
        if (gratitudeData && gratitudeData.length > 0) {
            const dates = gratitudeData.map(d => new Date(d.completed_at));
            let lastDate = new Date();
            if (dates[0].toDateString() !== lastDate.toDateString()) {
                lastDate.setDate(lastDate.getDate() - 1);
            }
            if (dates[0].toDateString() === lastDate.toDateString()) {
              currentStreak = 1;
              let lastStreakDate = new Date(lastDate);
              lastStreakDate.setDate(lastStreakDate.getDate() - 1);
              for (let i = 1; i < dates.length; i++) {
                if (dates[i].toDateString() === lastStreakDate.toDateString()) {
                  currentStreak++;
                  lastStreakDate.setDate(lastStreakDate.getDate() - 1);
                } else {
                  break;
                }
              }
            }
        }
        
        setStats({
            gratitudeCompletions: gratitudeData?.length || 0,
            gratitudeStreak: currentStreak,
            mindfulnessCompletions: mindfulnessData?.length || 0,
            mindfulnessWeekly: mindfulnessData?.filter(d => new Date(d.completed_at) > oneWeekAgo).length || 0,
            goalInteractions: goalData?.length || 0,
        });

        setLoading(false);
    }, [user, toast]);

    useEffect(() => {
        if (open) {
            fetchData();
        }
    }, [open, fetchData]);

    const badges = [
        { id: 'g1', title: 'Gratitude Starter', description: 'Complete 5 gratitude sessions.', earned: stats.gratitudeCompletions >= 5, icon: <Flame />, color: 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' },
        { id: 'm1', title: 'Mindful Warrior', description: 'Complete 7 mindful breathing sessions.', earned: stats.mindfulnessCompletions >= 7, icon: <Wind />, color: 'bg-gradient-to-br from-purple-400 to-indigo-500 text-white' },
        { id: 's1', title: 'Vision Aligner', description: 'Interact with goal setting 3 times.', earned: stats.goalInteractions >= 3, icon: <Target />, color: 'bg-gradient-to-br from-green-400 to-teal-500 text-white' },
    ];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl bg-white/80 backdrop-blur-xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold gradient-text text-center">Your Achievements</DialogTitle>
                    <DialogDescription className="text-center text-slate-600">
                        Track your progress and celebrate your well-being journey.
                    </DialogDescription>
                </DialogHeader>

                {loading ? <p className="text-center p-8">Loading achievements...</p> : (
                    <div className="p-4 space-y-6 max-h-[60vh] overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                            <div className="p-4 bg-orange-100/70 rounded-lg">
                                <p className="text-3xl font-bold text-orange-600">{stats.gratitudeStreak}</p>
                                <p className="text-sm font-semibold text-orange-800">Day Gratitude Streak</p>
                            </div>
                            <div className="p-4 bg-purple-100/70 rounded-lg">
                                <p className="text-3xl font-bold text-purple-600">{stats.mindfulnessWeekly}</p>
                                <p className="text-sm font-semibold text-purple-800">Mindful Sessions This Week</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-3">Badges</h3>
                            <div className="space-y-3">
                                {badges.map(badge => <BadgeCard key={badge.id} {...badge} />)}
                            </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default Achievements;