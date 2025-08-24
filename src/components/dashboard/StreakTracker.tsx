import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Flame, Calendar, Trophy } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export function StreakTracker() {
  const { state } = useApp();
  const { streak, totalXP } = state;

  return (
    <Card className="glass-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
            >
              <Flame className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h3 className="font-semibold text-lg">Learning Streak</h3>
              <p className="text-sm text-gray-600">Keep the momentum going!</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl gradient-text">{streak}</div>
            <div className="text-sm text-gray-500">days</div>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span className="text-sm">This week: 5 days</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-sm">{totalXP} XP earned</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}