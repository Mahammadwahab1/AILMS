import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { ChevronLeft, Play, BookOpen, HelpCircle, FileText, Upload, CheckCircle, Clock, Award } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function RoadmapPage() {
  const { state, dispatch } = useApp();
  const { currentSkill, roadmaps, projects } = state;
  const [showCapstone, setShowCapstone] = useState(false);

  if (!currentSkill) {
    return null;
  }

  const skillRoadmap = roadmaps[currentSkill] || [];
  const completedStages = skillRoadmap.filter(stage => stage.isCompleted).length;
  const totalStages = skillRoadmap.length;
  const overallProgress = (completedStages / totalStages) * 100;
  
  // Check if all stages are completed to show capstone project
  const allStagesCompleted = completedStages === totalStages;
  const hasSubmittedProject = projects.some(p => p.skillId === currentSkill);
  const approvedProject = projects.find(p => p.skillId === currentSkill && p.status === 'approved');

  const handleBackToDashboard = () => {
    dispatch({ type: 'SET_CURRENT_SKILL', payload: null });
    dispatch({ type: 'SET_PAGE', payload: 'dashboard' });
  };

  const handleLessonClick = (stageId: string) => {
    dispatch({ type: 'SET_CURRENT_STAGE', payload: stageId });
    dispatch({ type: 'SET_PAGE', payload: 'lesson' });
  };

  const getConceptIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'article': return BookOpen;
      case 'quiz': return HelpCircle;
      case 'case-study': return FileText;
      default: return BookOpen;
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl gradient-text font-bold capitalize">
            Data Analyst / {currentSkill.toUpperCase()} Roadmap
          </h1>
          <p className="text-gray-600 mt-2">
            Master {currentSkill.toUpperCase()} step by step with hands-on practice
          </p>
        </motion.div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Overall Progress</CardTitle>
                <Badge variant={overallProgress === 100 ? "default" : "secondary"}>
                  {completedStages}/{totalStages} stages
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={overallProgress} className="mb-2" />
              <p className="text-sm text-gray-600">
                {Math.round(overallProgress)}% complete
                {approvedProject && (
                  <span className="text-green-600 ml-2">✓ Project Approved!</span>
                )}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Roadmap Stages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {skillRoadmap.map((stage, index) => (
              <AccordionItem key={stage.id} value={stage.id}>
                <Card className="glass-card">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex items-center gap-4 w-full">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                        stage.isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                      }`}>
                        {stage.isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
                      </div>
                      
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-lg">{stage.title}</h3>
                        <p className="text-sm text-gray-600">{stage.description}</p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {stage.concepts.filter(c => c.isCompleted).length}/{stage.concepts.length} completed
                          </div>
                          <Progress value={stage.progress} className="w-20 h-2" />
                        </div>
                        
                        {stage.isCompleted && (
                          <Badge className="bg-green-100 text-green-700">
                            Completed
                          </Badge>
                        )}
                      </div>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent>
                    <div className="px-6 pb-4">
                      <div className="grid gap-3">
                        {stage.concepts.map((concept) => {
                          const Icon = getConceptIcon(concept.type);
                          return (
                            <motion.div
                              key={concept.id}
                              whileHover={{ scale: 1.01 }}
                              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                                concept.isCompleted 
                                  ? 'bg-green-50 border-green-200' 
                                  : 'bg-white border-gray-200 hover:border-indigo-300'
                              }`}
                              onClick={() => handleLessonClick(stage.id)}
                            >
                              <Icon className={`w-5 h-5 ${
                                concept.isCompleted ? 'text-green-600' : 'text-indigo-600'
                              }`} />
                              <div className="flex-1">
                                <h4 className="font-medium">{concept.title}</h4>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Clock className="w-3 h-3" />
                                  {concept.duration}
                                  <Badge variant="outline" className="text-xs">
                                    {concept.type}
                                  </Badge>
                                </div>
                              </div>
                              {concept.isCompleted && (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              )}
                            </motion.div>
                          );
                        })}
                      </div>
                      
                      <div className="mt-4 pt-4 border-t">
                        <Button 
                          onClick={() => handleLessonClick(stage.id)}
                          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600"
                        >
                          {stage.isCompleted ? 'Review Stage' : 'Start Learning'}
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Capstone Project */}
        <AnimatePresence>
          {allStagesCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-8"
            >
              <Card className="glass-card border-2 border-gradient-to-r from-yellow-400 to-orange-500">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Capstone Project</CardTitle>
                      <p className="text-gray-600">Demonstrate your {currentSkill.toUpperCase()} mastery</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  {!hasSubmittedProject ? (
                    <div className="space-y-4">
                      <p className="text-sm text-gray-700">
                        Congratulations on completing all stages! Now it's time to showcase your skills 
                        with a real-world project. Upload your project files and description below.
                      </p>
                      
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="font-medium mb-2">Upload Project Files</h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Drag and drop your files here, or click to browse
                        </p>
                        <Button className="bg-gradient-to-r from-yellow-500 to-orange-500">
                          Choose Files
                        </Button>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">Project Description</label>
                        <textarea 
                          className="w-full p-3 border border-gray-300 rounded-lg"
                          rows={4}
                          placeholder="Describe your project, the problem it solves, and the technologies used..."
                        />
                      </div>
                      
                      <Button 
                        className="w-full bg-gradient-to-r from-yellow-500 to-orange-500"
                        onClick={() => {
                          // Mock project submission
                          const mockProject = {
                            id: 'project-' + Date.now(),
                            userId: state.user?.id || '',
                            skillId: currentSkill,
                            title: `${currentSkill.toUpperCase()} Data Analysis Project`,
                            description: 'A comprehensive project showcasing SQL skills...',
                            files: [],
                            status: 'pending' as const,
                            submittedAt: new Date().toISOString()
                          };
                          dispatch({ type: 'SUBMIT_PROJECT', payload: mockProject });
                        }}
                      >
                        Submit Project for Review
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className={`p-4 rounded-lg ${
                        approvedProject 
                          ? 'bg-green-50 border border-green-200' 
                          : 'bg-yellow-50 border border-yellow-200'
                      }`}>
                        <div className="flex items-center gap-3">
                          {approvedProject ? (
                            <CheckCircle className="w-6 h-6 text-green-600" />
                          ) : (
                            <Clock className="w-6 h-6 text-yellow-600" />
                          )}
                          <div>
                            <h3 className="font-medium">
                              {approvedProject ? 'Project Approved! 🎉' : 'Project Under Review'}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {approvedProject 
                                ? 'Congratulations! Your project has been approved and added to your resume.'
                                : 'Your project is being reviewed. You\'ll be notified once it\'s approved.'
                              }
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {approvedProject && (
                        <div className="text-center">
                          <Button variant="outline">
                            View Certificate
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}