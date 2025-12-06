import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Award, CheckCircle, Flame } from 'lucide-react';

const gratitudeStatements = [
  "I am grateful for the opportunity to make a difference through my work.",
  "I appreciate the support and love of my family.",
  "I am thankful for my health and the ability to show up today.",
  "I value the trust placed in me by my team and peers.",
  "I am grateful for the small wins that build big success.",
  "I feel blessed to contribute to something meaningful.",
  "I am thankful for the chance to grow and learn daily.",
  "I am grateful that my work supports my family's wellbeing.",
  "I appreciate the calm moments that allow clarity.",
  "I am thankful that I am working not just for myself, but for a better world."
];

const pastelColors = [
  "bg-blue-100/70 border-blue-200/80 text-blue-800",
  "bg-green-100/70 border-green-200/80 text-green-800",
  "bg-yellow-100/70 border-yellow-200/80 text-yellow-800",
  "bg-purple-100/70 border-purple-200/80 text-purple-800",
  "bg-pink-100/70 border-pink-200/80 text-pink-800",
  "bg-teal-100/70 border-teal-200/80 text-teal-800",
  "bg-orange-100/70 border-orange-200/80 text-orange-800",
  "bg-red-100/70 border-red-200/80 text-red-800",
  "bg-lime-100/70 border-lime-200/80 text-lime-800",
  "bg-cyan-100/70 border-cyan-200/80 text-cyan-800",
];

const GratitudeReflections = ({ open, onOpenChange, onComplete }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [completedToday, setCompletedToday] = useState(false);
  const [streak, setStreak] = useState(0);
  const [completions, setCompletions] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('gratitude_log')
      .select('completed_at')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false });

    if (error) {
      toast({ variant: 'destructive', title: 'Error fetching data', description: error.message });
      setLoading(false);
      return;
    }

    if (data) {
      setCompletions(data.length);
      const today = new Date().toISOString().split('T')[0];
      const todayEntry = data.find(d => d.completed_at === today);
      if (todayEntry) {
        setCompletedToday(true);
      } else {
        setCompletedToday(false);
      }
      
      let currentStreak = 0;
      if (data.length > 0) {
        const dates = data.map(d => new Date(d.completed_at));
        
        let lastDate = new Date();
        if (dates[0].toDateString() !== lastDate.toDateString()){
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
      setStreak(currentStreak);
    }
    setLoading(false);
  }, [user, toast]);

  useEffect(() => {
    if (open) {
      fetchData();
    }
  }, [open, fetchData]);

  const handleMarkComplete = async () => {
    if (!user) return;
    setLoading(true);

    const today = new Date().toISOString().split('T')[0];
    const { data: existing, error: existingError } = await supabase.from('gratitude_log').select('id').eq('user_id', user.id).eq('completed_at', today);

    if (existingError) {
        toast({ variant: 'destructive', title: 'Error checking progress', description: existingError.message });
        setLoading(false);
        return;
    }

    if (existing && existing.length > 0) {
        setCompletedToday(true);
        toast({ title: "Already completed for today!" });
        setLoading(false);
        return;
    }

    const { error } = await supabase
      .from('gratitude_log')
      .insert({ user_id: user.id, completed_at: today });

    if (error) { 
      toast({ variant: 'destructive', title: 'Error saving progress', description: error.message });
    } else {
      setCompletedToday(true);
      setStreak(prev => prev + 1);
      setCompletions(prev => prev + 1);
      toast({
        title: "Gratitude Logged!",
        description: "You've completed your gratitude reflection for today. Well done!",
      });
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      onComplete?.();
      if (completions + 1 === 5) {
        toast({
            title: "Badge Unlocked!",
            description: "You've earned the 'Gratitude Starter' badge!",
        });
      }
    }
    setLoading(false);
  };
  
  const hasGratitudeStarterBadge = completions >= 5;

  return (
    <>
      <AnimatePresence>
        {showConfetti && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 }}>
            <Confetti recycle={false} numberOfPieces={300} />
          </motion.div>
        )}
      </AnimatePresence>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="w-[95vw] max-w-3xl bg-white/80 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-bold gradient-text text-center">Gratitude Reflections</DialogTitle>
            <DialogDescription className="text-center text-slate-600 px-2 sm:px-4 text-sm sm:text-base">
              Take a deep breath. Read each gratitude reflection slowly. Let each word land. Reflect. Feel. Appreciate.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-2 sm:p-4 max-h-[60vh] overflow-y-auto">
            {gratitudeStatements.map((statement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-3 sm:p-4 rounded-lg border text-xs sm:text-sm ${pastelColors[index % pastelColors.length]}`}
              >
                {statement}
              </motion.div>
            ))}
          </div>
          <DialogFooter className="flex flex-col sm:flex-row items-center justify-between w-full px-4 pt-4 gap-4">
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
               <div className="flex items-center gap-2 text-orange-500 font-semibold text-xs sm:text-sm">
                    <Flame className="w-4 h-4 sm:w-5 sm:h-5"/>
                    <span>{streak} {streak === 1 ? 'day' : 'days'} in a row!</span>
               </div>
               {hasGratitudeStarterBadge && (
                <div className="flex items-center gap-2 text-yellow-600 font-semibold bg-yellow-100/80 px-3 py-1 rounded-full text-xs sm:text-sm">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5"/>
                    <span>Gratitude Starter</span>
                </div>
               )}
            </div>
            <Button onClick={handleMarkComplete} disabled={completedToday || loading} className="w-full sm:w-auto">
              <CheckCircle className="mr-2 h-4 w-4" />
              {completedToday ? "Completed for Today" : (loading ? "Saving..." : "Mark Complete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default GratitudeReflections;