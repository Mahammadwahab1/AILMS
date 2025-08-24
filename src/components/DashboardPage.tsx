import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  BookOpen, 
  Target, 
  Trophy, 
  Clock, 
  TrendingUp,
  Play,
  CheckCircle,
  Calendar,
  Zap,
  Star,
  ArrowRight,
  Users,
  Award
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { AdDisplay } from './AdDisplay';

export function DashboardPage() {
  const { state, dispatch } = useApp();
  const { user, userSkills, roadmaps, currentSkill, streak, totalXP } = state;
  const [selectedSkill, setSelectedSkill] = useState(currentSkill || userSkills?.skills[0]?.toLowerCase());

  if (!user || !userSkills) {
    return null;
  }

  const currentRoadmap = selectedSkill ? roadmaps[selectedSkill] : null;
  const completedStages = currentRoadmap?.filter(stage => stage.isCompleted).length || 0;
  const totalStages = currentRoadmap?.length || 0;
  const overallProgress = totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0;

  const getNextLesson = () => {
    if (!currentRoadmap) return null;
    
    for (const stage of currentRoadmap) {
      if (!stage.isCompleted) {
        const nextConcept = stage.concepts.find(concept => !concept.isCompleted);
        if (nextConcept) {
          return { stage, concept: nextConcept };
        }
      }
    }
    return null;
  };

  const nextLesson = getNextLesson();

  const handleContinueLearning = () => {
    if (nextLesson && selectedSkill) {
      dispatch({ type: 'SET_CURRENT_SKILL', payload: selectedSkill });
      dispatch({ type: 'SET_CURRENT_STAGE', payload: nextLesson.stage.id });
      dispatch({ type: 'SET_PAGE', payload: 'lesson' });
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getStreakEmoji = () => {
    if (streak >= 30) return '🔥';
    if (streak >= 7) return '⚡';
    if (streak >= 3) return '💪';
    return '🎯';
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl gradient-text font-bold">
                {getGreeting()}, {user.name.split(' ')[0]}! {getStreakEmoji()}
              </h1>
              <p className="text-gray-600 mt-1">Ready to continue your learning journey?</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-orange-600">{streak}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-600">{totalXP}</div>
                <div className="text-sm text-gray-600">Total XP</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Continue Learning Card */}
            {nextLesson && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="glass-card bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Play className="w-5 h-5 text-indigo-600" />
                          Continue Learning
                        </CardTitle>
                        <CardDescription>Pick up where you left off</CardDescription>
                      </div>
                      <Badge className="bg-indigo-600">
                        {nextLesson.concept.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium">{nextLesson.stage.title}</h4>
                        <p className="text-sm text-gray-600">{nextLesson.concept.title}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          {nextLesson.concept.duration}
                        </div>
                        
                        <Button onClick={handleContinueLearning} className="bg-indigo-600 hover:bg-indigo-700">
                          Continue Learning
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Progress Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Your Progress
                  </CardTitle>
                  <CardDescription>Track your learning across all skills</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {userSkills.skills.map((skill) => {
                      const skillRoadmap = roadmaps[skill.toLowerCase()] || [];
                      const skillCompleted = skillRoadmap.filter(stage => stage.isCompleted).length;
                      const skillTotal = skillRoadmap.length;
                      const skillProgress = skillTotal > 0 ? Math.round((skillCompleted / skillTotal) * 100) : 0;
                      
                      return (
                        <div 
                          key={skill}
                          className={`p-4 rounded-lg border cursor-pointer transition-all ${
                            selectedSkill === skill.toLowerCase() 
                              ? 'border-indigo-300 bg-indigo-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedSkill(skill.toLowerCase())}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-medium">
                                {skill.charAt(0)}
                              </div>
                              <div>
                                <h4 className="font-medium capitalize">{skill}</h4>
                                <p className="text-sm text-gray-600">
                                  {skillCompleted} of {skillTotal} stages completed
                                </p>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className="text-lg font-bold text-indigo-600">{skillProgress}%</div>
                              {skillProgress === 100 && (
                                <Trophy className="w-5 h-5 text-yellow-500 mx-auto" />
                              )}
                            </div>
                          </div>
                          
                          <Progress value={skillProgress} className="h-2" />
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Dashboard Ads */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AdDisplay placement="dashboard" />
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Your learning history</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentRoadmap?.slice(0, 3).map((stage) => (
                      <div key={stage.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          stage.isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'
                        }`}>
                          {stage.isCompleted ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <BookOpen className="w-4 h-4" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <h5 className="font-medium text-sm">{stage.title}</h5>
                          <p className="text-xs text-gray-600">{stage.description}</p>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {stage.progress}%
                          </div>
                          <div className="text-xs text-gray-500">
                            {stage.concepts.filter(c => c.isCompleted).length}/{stage.concepts.length}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Your Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">Current Streak</span>
                      </div>
                      <span className="font-bold text-orange-600">{streak} days</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Total XP</span>
                      </div>
                      <span className="font-bold text-purple-600">{totalXP}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm">Completed</span>
                      </div>
                      <span className="font-bold text-yellow-600">{completedStages}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Progress</span>
                      </div>
                      <span className="font-bold text-green-600">{overallProgress}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {streak >= 7 && (
                      <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <Zap className="w-4 h-4 text-orange-600" />
                        </div>
                        <div>
                          <h5 className="font-medium text-sm">Week Warrior</h5>
                          <p className="text-xs text-gray-600">7+ day streak</p>
                        </div>
                      </div>
                    )}
                    
                    {completedStages >= 1 && (
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <h5 className="font-medium text-sm">First Steps</h5>
                          <p className="text-xs text-gray-600">Completed first stage</p>
                        </div>
                      </div>
                    )}
                    
                    {totalXP >= 500 && (
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <Star className="w-4 h-4 text-purple-600" />
                        </div>
                        <div>
                          <h5 className="font-medium text-sm">XP Master</h5>
                          <p className="text-xs text-gray-600">500+ XP earned</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar Ads */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AdDisplay placement="lesson" className="sidebar-ads" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}