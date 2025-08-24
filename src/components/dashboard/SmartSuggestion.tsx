import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { BookOpen, Clock, TrendingUp } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export function SmartSuggestion() {
  const { state } = useApp();

  const suggestion = {
    title: "Perfect timing for SQL Joins!",
    reason: "Based on your progress in filtering, you're ready for the next step",
    duration: "15 min",
    difficulty: "Intermediate",
    type: "Video + Practice",
    confidence: 92
  };

  return (
    <Card className="glass-card">
      <CardContent className="p-6">
        <div className="flex items-start gap-3">
          <motion.div
            className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <TrendingUp className="w-5 h-5 text-white" />
          </motion.div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold">{suggestion.title}</h3>
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                {suggestion.confidence}% match
              </Badge>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{suggestion.reason}</p>
            
            <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {suggestion.duration}
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {suggestion.type}
              </div>
              <Badge variant="outline" className="text-xs">
                {suggestion.difficulty}
              </Badge>
            </div>
            
            <div className="flex gap-2">
              <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-500">
                Start Now
              </Button>
              <Button size="sm" variant="outline">
                Save for Later
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}