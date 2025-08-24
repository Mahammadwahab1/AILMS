import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Heart, Zap, Target, Sparkles } from 'lucide-react';

const nudges = [
  {
    icon: Heart,
    title: "You're making great progress!",
    message: "Your consistency in SQL is inspiring. Keep building those skills!",
    color: "from-pink-500 to-rose-500",
    action: "Continue Learning"
  },
  {
    icon: Zap,
    title: "Ready for a challenge?",
    message: "You've mastered the basics. Time to tackle some advanced concepts!",
    color: "from-yellow-500 to-orange-500",
    action: "Take Challenge"
  },
  {
    icon: Target,
    title: "Stay focused on your goal",
    message: "Data Analyst role is within reach. You're 60% there!",
    color: "from-green-500 to-emerald-500",
    action: "View Progress"
  },
  {
    icon: Sparkles,
    title: "Time for a quick win!",
    message: "Complete one more lesson to unlock your next milestone.",
    color: "from-purple-500 to-indigo-500",
    action: "Quick Learn"
  }
];

export function EmotionalNudge() {
  const [currentNudge, setCurrentNudge] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNudge((prev) => (prev + 1) % nudges.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nudge = nudges[currentNudge];
  const Icon = nudge.icon;

  return (
    <Card className="glass-card overflow-hidden">
      <CardContent className="p-6">
        <motion.div
          key={currentNudge}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start gap-3">
            <motion.div
              className={`p-2 bg-gradient-to-r ${nudge.color} rounded-full`}
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Icon className="w-5 h-5 text-white" />
            </motion.div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-base mb-1">{nudge.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{nudge.message}</p>
              
              <Button
                size="sm"
                className={`bg-gradient-to-r ${nudge.color} hover:opacity-90 text-white`}
              >
                {nudge.action}
              </Button>
            </div>
          </div>
        </motion.div>
        
        {/* Progress dots */}
        <div className="flex justify-center gap-1 mt-4">
          {nudges.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                index === currentNudge ? 'bg-indigo-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}