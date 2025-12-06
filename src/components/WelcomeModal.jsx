import React from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const WelcomeModal = ({ open, onOpenChange, onDisable }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-2xl bg-gradient-to-br from-lavender-50 via-blue-50 to-white p-6 sm:p-10 rounded-2xl shadow-2xl border-0 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-xl sm:text-2xl font-bold gradient-text mb-4">
            Your well-being is not a luxury. It’s your power source.
          </h2>
          <div className="max-h-[60vh] overflow-y-auto px-2 space-y-4">
            <p className="text-slate-600 text-sm sm:text-base">
              In today’s fast-paced, high-pressure work culture, stress, burnout, and emotional fatigue are silently eroding performance and happiness. That’s where Workplace Wellness steps in — your personal wellness buddy, built for the modern professional.
            </p>
            
            <div className="text-left text-slate-700 space-y-2 sm:space-y-4 max-w-lg mx-auto">
              <p className="font-semibold text-base sm:text-lg">🌱 This is more than a platform — it's your safe space.</p>
              <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm">
                <li>Track your emotions, reflect with purpose, and build daily awareness</li>
                <li>Practice quick mental resets like gratitude and mindful breathing</li>
                <li>Set goals that connect your work to your life’s greater meaning</li>
              </ul>
            </div>

            <p className="text-slate-600 font-semibold text-sm sm:text-base">
              🧘‍♂️ It’s science-backed, human-first, and just 5 minutes a day.
            </p>
            <p className="text-slate-500 italic text-sm sm:text-base">
              ✅ No judgment. No pressure. Just space to grow and breathe.
            </p>

            <p className="text-base sm:text-lg font-bold text-slate-800">
              Your calm is your superpower. Let’s protect it — together.
            </p>
          </div>

          <Button 
            onClick={() => onOpenChange(false)}
            className="mt-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 w-full sm:w-auto"
          >
            👉 Let’s Begin My Wellness Journey
          </Button>

          <div className="flex items-center space-x-2 mt-4 sm:mt-6">
            <Checkbox 
              id="dont-show-again" 
              onCheckedChange={(checked) => {
                if (checked && onDisable) {
                  onDisable();
                }
              }} 
            />
            <Label htmlFor="dont-show-again" className="text-xs sm:text-sm font-medium text-slate-500 cursor-pointer">
              Don't show this again
            </Label>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default WelcomeModal;