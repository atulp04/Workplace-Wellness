import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Award, CheckCircle, Wind, BarChart } from 'lucide-react';

const MindfulBreathing = ({ open, onOpenChange, onComplete }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [completions, setCompletions] = useState(0);
  const [weeklyCompletions, setWeeklyCompletions] = useState(0);
  const [animationState, setAnimationState] = useState('still');
  
  const startBellRef = useRef(null);
  const endBellRef = useRef(null);
  const timerRef = useRef(null);
  const animationIntervalRef = useRef(null);

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('mindfulness_log')
      .select('completed_at')
      .eq('user_id', user.id);
      
    if (error) {
      toast({ variant: 'destructive', title: 'Error fetching data', description: error.message });
      setLoading(false);
      return;
    }

    if (data) {
        setCompletions(data.length);
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const weekly = data.filter(d => new Date(d.completed_at) > oneWeekAgo).length;
        setWeeklyCompletions(weekly);
    }
    setLoading(false);
  }, [user, toast]);

  useEffect(() => {
    if (open) {
      fetchData();
      setSessionStarted(false);
      setSessionCompleted(false);
      setTimeLeft(300);
      setAnimationState('still');
    } else {
      clearInterval(timerRef.current);
      clearInterval(animationIntervalRef.current);
    }
    return () => {
        clearInterval(timerRef.current);
        clearInterval(animationIntervalRef.current);
    }
  }, [open, fetchData]);

  const startAnimationCycle = () => {
    setAnimationState('inhale');
    animationIntervalRef.current = setInterval(() => {
        setAnimationState('hold');
        setTimeout(() => setAnimationState('exhale'), 2000);
        setTimeout(() => setAnimationState('inhale'), 8000);
    }, 12000);
  }

  const startSession = () => {
    setSessionStarted(true);
    startBellRef.current.play();
    startAnimationCycle();

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          clearInterval(animationIntervalRef.current);
          setAnimationState('still');
          endBellRef.current.play();
          setSessionCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSessionComplete = async () => {
    if (!user) return;
    setLoading(true);

    const { error } = await supabase
      .from('mindfulness_log')
      .insert({ user_id: user.id });

    if (error) {
      toast({ variant: 'destructive', title: 'Error saving progress', description: error.message });
    } else {
        const newTotalCompletions = completions + 1;
        setCompletions(newTotalCompletions);
        setWeeklyCompletions(prev => prev + 1);
        toast({
            title: "Session Logged!",
            description: "You've completed your mindful breathing session. Great job!",
        });
        onComplete?.();
        if (newTotalCompletions === 7) {
            toast({
                title: "Badge Unlocked!",
                description: "You've earned the 'Mindful Warrior' badge!",
            });
        }
        onOpenChange(false);
    }
    setLoading(false);
  };
  
  const hasMindfulWarriorBadge = completions >= 7;

  const animationText = {
      inhale: "Inhale...",
      hold: "Hold...",
      exhale: "Exhale...",
      still: "Ready?"
  }

  const animationVariants = {
      inhale: { scale: 1.2, transition: { duration: 4, ease: 'easeInOut' } },
      hold: { scale: 1.2, transition: { duration: 2, ease: 'easeInOut' } },
      exhale: { scale: 1, transition: { duration: 6, ease: 'easeInOut' } },
      still: { scale: 1, transition: { duration: 1 } }
  }

  return (
    <>
      <audio ref={startBellRef} src="https://actions.google.com/sounds/v1/alarms/bell_timer.ogg" preload="auto" />
      <audio ref={endBellRef} src="https://actions.google.com/sounds/v1/alarms/bell_timer.ogg" preload="auto" />
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="w-[95vw] max-w-xl bg-white/80 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-bold gradient-text text-center">Mindful Breathing – 5 Mins</DialogTitle>
          </DialogHeader>

          {!sessionStarted ? (
            <div className="p-4 text-center">
                <DialogDescription className="text-slate-600 mb-6 text-sm sm:text-base">
                You're about to begin a 5-minute mindful breathing exercise. Sit comfortably. When you hear the bell, begin. Inhale for 4 seconds, hold for 2, exhale for 6. A second bell will signal the end. Let this be your pause and recharge moment.
                </DialogDescription>
                <Button onClick={startSession} size="lg">
                    <Wind className="mr-2 h-5 w-5" />
                    Begin Session
                </Button>
            </div>
          ) : (
            <div className="p-4 flex flex-col items-center justify-center">
                <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-purple-200/50 flex items-center justify-center mb-6">
                    <motion.div 
                        className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center"
                        animate={animationState}
                        variants={animationVariants}
                        initial="still"
                    >
                        <span className="text-white font-bold text-base sm:text-lg">{animationText[animationState]}</span>
                    </motion.div>
                </div>
                <div className="text-3xl sm:text-4xl font-mono text-slate-700 mb-6">
                    {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </div>
                {sessionCompleted && (
                    <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}}>
                        <Button onClick={handleSessionComplete} disabled={loading} size="lg">
                            <CheckCircle className="mr-2 h-5 w-5" />
                            {loading ? "Saving..." : "Session Completed"}
                        </Button>
                    </motion.div>
                )}
            </div>
          )}
          
          <DialogFooter className="flex flex-col sm:flex-row items-center justify-between w-full px-4 pt-4 border-t border-slate-200/80 gap-4">
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
               <div className="flex items-center gap-2 text-blue-500 font-semibold text-xs sm:text-sm">
                    <BarChart className="w-4 h-4 sm:w-5 sm:h-5"/>
                    <span>{weeklyCompletions} {weeklyCompletions === 1 ? 'session' : 'sessions'} this week</span>
               </div>
               {hasMindfulWarriorBadge && (
                <div className="flex items-center gap-2 text-purple-600 font-semibold bg-purple-100/80 px-3 py-1 rounded-full text-xs sm:text-sm">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5"/>
                    <span>Mindful Warrior</span>
                </div>
               )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MindfulBreathing;