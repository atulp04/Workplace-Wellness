import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, PenSquare } from 'lucide-react';

const FounderInsights = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8"
    >
      <h2 className="text-3xl font-bold gradient-text mb-4 text-center sm:text-left">Insights from the Founder</h2>
      <div className="space-y-6">
        <Card className="overflow-hidden border-blue-100/80 bg-gradient-to-br from-blue-50/50 to-white/60 shadow-lg">
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <motion.div 
                className="md:col-span-1 flex justify-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img
                  src="https://storage.googleapis.com/hostinger-horizons-assets-prod/e3096a43-2298-4aa4-a546-535e1b3ee866/1b657847838521ff81a56c8c3ad39793.jpg"
                  alt="Listen to Yourself book cover"
                  className="rounded-lg shadow-2xl w-48 md:w-full max-w-xs object-cover"
                />
              </motion.div>
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
                    Listen to Yourself
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-slate-600 mb-4">
                  The most practical approach to self-transformation. This book takes you on a transformative journey to explore the power of positive inner dialogue — revealing how thoughts, beliefs, and emotions shape your mindset, behavior, and results. Learn to shift your internal conversation and unlock growth in every area of life: from health to relationships to performance.
                </p>
                <Button asChild size="sm">
                  <a href="https://amzn.in/d/ioaa7DZ" target="_blank" rel="noopener noreferrer">
                    👉 Read on Amazon
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-purple-100/80 bg-gradient-to-br from-purple-50/50 to-white/60 shadow-lg">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-2">
              <PenSquare className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
                Mindset Reflections
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-600 mb-4">
              Cultivate personal growth by adopting positive inner dialogues. Learn how to shape your mindset, boost self-esteem, and improve relationships through practical insights.
            </p>
            <Button asChild size="sm" variant="secondary">
              <a href="https://yoursuccesscoach.blog" target="_blank" rel="noopener noreferrer">
                👉 Explore the Blog
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default FounderInsights;