import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Award, Pin, Star, CheckCircle } from 'lucide-react';

const goalStatements = [
  "My professional goals are a bridge to my personal dreams.",
  "Every step I take at work brings me closer to supporting my family.",
  "I set goals that challenge me and uplift others.",
  "Clarity in my work goals brings balance to my life.",
  "My goals reflect my values and long-term vision.",
  "Each goal I set honors both my ambition and my wellbeing.",
  "My success benefits not just me, but my community.",
  "I break my goals into small, meaningful actions I can take daily.",
  "I am focused, resilient, and driven by purpose.",
  "I align my effort today with the life I want tomorrow."
];

const pastelColors = [
  "bg-green-100/70 border-green-200/80 text-green-800",
  "bg-teal-100/70 border-teal-200/80 text-teal-800",
  "bg-blue-100/70 border-blue-200/80 text-blue-800",
];

const GoalSetting = ({ open, onOpenChange, onComplete }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [interactions, setInteractions] = useState(0);
  const [pinnedGoalId, setPinnedGoalId] = useState(null);

  const goalOfTheDay = useMemo(() => {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    return {
        id: dayOfYear % goalStatements.length,
        text: goalStatements[dayOfYear % goalStatements.length]
    };
  }, [open]);

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('goal_setting_log')
      .select('id, pinned_goal_id')
      .eq('user_id', user.id);
      
    if (error) {
      toast({ variant: 'destructive', title: 'Error fetching data', description: error.message });
    } else if (data) {
      setInteractions(data.length);
      const lastPin = data.reverse().find(d => d.pinned_goal_id !== null);
      if(lastPin) setPinnedGoalId(lastPin.pinned_goal_id);
    }
    setLoading(false);
  }, [user, toast]);

  useEffect(() => {
    if (open) {
      fetchData();
      logInteraction('view');
    }
  }, [open, fetchData]);
  
  const logInteraction = async (type, goalId = null) => {
      if (!user) return;
      
      const { error } = await supabase
        .from('goal_setting_log')
        .insert({ user_id: user.id, interaction_type: type, pinned_goal_id: goalId });
        
      if (error) {
        toast({ variant: 'destructive', title: 'Error saving progress', description: error.message });
      } else {
        const newInteractions = interactions + 1;
        setInteractions(newInteractions);
        if (newInteractions === 3) {
            toast({
                title: "Badge Unlocked!",
                description: "You've earned the 'Vision Aligner' badge!",
            });
        }
        if (type !== 'view') onComplete?.();
      }
  }

  const handlePinGoal = (id) => {
    if (pinnedGoalId === id) {
        setPinnedGoalId(null);
        toast({ title: 'Goal unpinned!' });
    } else {
        setPinnedGoalId(id);
        logInteraction('pin', id);
        toast({ title: 'Goal pinned as favorite!' });
    }
  };

  const hasVisionAlignerBadge = interactions >= 3;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-3xl bg-white/80 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold gradient-text text-center">Purposeful Goal Setting</DialogTitle>
          <DialogDescription className="text-center text-slate-600 px-2 sm:px-4 text-sm sm:text-base">
            These reflections are here to align your work with what truly matters. Read slowly. Let each goal inspire you toward deeper focus and purpose.
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-2 sm:p-4 space-y-4 max-h-[60vh] overflow-y-auto">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 sm:p-4 rounded-lg bg-yellow-100/80 border border-yellow-300/80 text-yellow-900 shadow-lg"
            >
                <h4 className="font-bold flex items-center mb-2 text-sm sm:text-base"><Pin className="w-5 h-5 mr-2" /> Goal of the Day</h4>
                <p className="text-sm sm:text-base">{goalOfTheDay.text}</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {goalStatements.map((statement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-3 rounded-lg border text-sm relative transition-all ${pastelColors[index % pastelColors.length]} ${pinnedGoalId === index ? 'ring-2 ring-yellow-500' : ''}`}
                >
                  <p className="pr-8 text-xs sm:text-sm">{statement}</p>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-1 right-1 h-8 w-8"
                    onClick={() => handlePinGoal(index)}
                  >
                    <Star className={`w-5 h-5 transition-colors ${pinnedGoalId === index ? 'text-yellow-500 fill-yellow-500' : 'text-slate-400 hover:text-yellow-500'}`} />
                  </Button>
                </motion.div>
              ))}
            </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row items-center justify-between w-full px-4 pt-4 gap-4">
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
             {hasVisionAlignerBadge && (
              <div className="flex items-center gap-2 text-green-600 font-semibold bg-green-100/80 px-3 py-1 rounded-full text-xs sm:text-sm">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5"/>
                  <span>Vision Aligner</span>
              </div>
             )}
          </div>
          <Button onClick={() => onOpenChange(false)} variant="outline" className="w-full sm:w-auto">
            <CheckCircle className="mr-2 h-4 w-4" />
            Done for today
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default GoalSetting;