import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Separator } from './ui/separator';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  BookOpen, 
  Video, 
  FileText, 
  HelpCircle, 
  Brain,
  Clock,
  Users,
  Target,
  ChevronRight,
  Globe,
  Building2
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CourseTemplate, RoadmapStage, Concept, VideoContent, ArticleContent, QuizContent, CaseStudyContent, AIPromptConfig } from '../types';

// Helper function to get concept icons
const getConceptIcon = (type: string) => {
  switch (type) {
    case 'video': return Video;
    case 'article': return FileText;
    case 'quiz': return HelpCircle;
    case 'case-study': return BookOpen;
    default: return BookOpen;
  }
};

// Helper function to extract YouTube ID from URL
const extractYouTubeId = (url: string): string => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return match ? match[1] : '';
};

export function CourseManagementPage() {
  const { state, dispatch } = useApp();
  const { courseTemplates } = state;
  
  const [selectedTemplate, setSelectedTemplate] = useState<CourseTemplate | null>(null);
  const [isCreateTemplateOpen, setIsCreateTemplateOpen] = useState(false);
  const [isEditStageOpen, setIsEditStageOpen] = useState(false);
  const [isEditConceptOpen, setIsEditConceptOpen] = useState(false);
  const [currentStage, setCurrentStage] = useState<RoadmapStage | null>(null);
  const [currentConcept, setCurrentConcept] = useState<Concept | null>(null);

  const handleCreateTemplate = (formData: any) => {
    const newTemplate: CourseTemplate = {
      id: 'template-' + Date.now(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      stages: [],
      isGlobal: formData.isGlobal,
      createdBy: state.user?.id || 'platform-owner',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
      tags: formData.tags?.split(',').map((tag: string) => tag.trim()) || [],
      difficulty: formData.difficulty,
      estimatedDuration: formData.estimatedDuration,
      learningOutcomes: formData.learningOutcomes?.split('\n').filter((outcome: string) => outcome.trim()) || []
    };
    
    dispatch({ type: 'ADD_COURSE_TEMPLATE', payload: newTemplate });
    setIsCreateTemplateOpen(false);
  };

  const handleAddStage = (templateId: string, stageData: any) => {
    const template = courseTemplates.find(t => t.id === templateId);
    if (!template) return;

    const newStage: RoadmapStage = {
      id: 'stage-' + Date.now(),
      title: stageData.title,
      description: stageData.description,
      concepts: [],
      isCompleted: false,
      progress: 0,
      learningObjectives: stageData.learningObjectives?.split('\n').filter((obj: string) => obj.trim()) || [],
      prerequisites: stageData.prerequisites?.split('\n').filter((req: string) => req.trim()) || [],
      estimatedDuration: stageData.estimatedDuration,
      difficulty: stageData.difficulty,
      order: template.stages.length
    };

    const updatedTemplate = {
      ...template,
      stages: [...template.stages, newStage],
      updatedAt: new Date().toISOString()
    };

    dispatch({ type: 'UPDATE_COURSE_TEMPLATE', payload: updatedTemplate });
    setSelectedTemplate(updatedTemplate);
  };

  const handleAddConcept = (stageId: string, conceptData: any) => {
    if (!selectedTemplate) return;
    
    const newConcept: Concept = {
      id: 'concept-' + Date.now(),
      title: conceptData.title,
      type: conceptData.type,
      duration: conceptData.duration,
      isCompleted: false,
      order: selectedTemplate.stages.find(s => s.id === stageId)?.concepts.length || 0,
      content: conceptData.type === 'video' ? {
        video: {
          id: 'video-' + Date.now(),
          title: conceptData.title,
          youtubeId: extractYouTubeId(conceptData.youtubeUrl || ''),
          youtubeUrl: conceptData.youtubeUrl || '',
          duration: conceptData.duration,
          isWatched: false,
          description: conceptData.description
        }
      } : conceptData.type === 'article' ? {
        article: {
          id: 'article-' + Date.now(),
          title: conceptData.title,
          summary: conceptData.summary || '',
          content: conceptData.content || '',
          externalUrl: conceptData.externalUrl,
          readTime: conceptData.duration,
          isRead: false,
          author: conceptData.author
        }
      } : conceptData.type === 'case-study' ? {
        caseStudy: {
          id: 'case-study-' + Date.now(),
          title: conceptData.title,
          scenario: conceptData.scenario || '',
          context: conceptData.context || '',
          questions: conceptData.questions?.split('\n').filter((q: string) => q.trim()) || [],
          solution: conceptData.solution || '',
          learningObjectives: conceptData.learningObjectives?.split('\n').filter((obj: string) => obj.trim()) || [],
          isCompleted: false,
          difficulty: conceptData.difficulty || 'beginner'
        }
      } : undefined,
      aiPrompt: conceptData.systemPrompt ? {
        id: 'ai-prompt-' + Date.now(),
        systemPrompt: conceptData.systemPrompt,
        context: conceptData.aiContext || '',
        examples: conceptData.aiExamples?.split('\n').filter((ex: string) => ex.trim()) || [],
        temperature: conceptData.temperature || 0.7,
        maxTokens: conceptData.maxTokens || 1000
      } : undefined
    };

    const updatedStages = selectedTemplate.stages.map(stage => 
      stage.id === stageId 
        ? { ...stage, concepts: [...stage.concepts, newConcept] }
        : stage
    );

    const updatedTemplate = {
      ...selectedTemplate,
      stages: updatedStages,
      updatedAt: new Date().toISOString()
    };

    dispatch({ type: 'UPDATE_COURSE_TEMPLATE', payload: updatedTemplate });
    setSelectedTemplate(updatedTemplate);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl gradient-text font-bold">Course Management</h1>
            <p className="text-gray-600 mt-1">Create and manage course templates for all tenants</p>
          </div>
          
          <Dialog open={isCreateTemplateOpen} onOpenChange={setIsCreateTemplateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600">
                <Plus className="w-4 h-4 mr-2" />
                Create Template
              </Button>
            </DialogTrigger>
            <CreateTemplateDialog onSubmit={handleCreateTemplate} />
          </Dialog>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Templates List */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Course Templates ({courseTemplates.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {courseTemplates.map((template) => (
                    <motion.div
                      key={template.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedTemplate?.id === template.id 
                          ? 'bg-indigo-50 border-indigo-300' 
                          : 'bg-white border-gray-200 hover:border-indigo-200'
                      }`}
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium text-sm">{template.title}</h3>
                          <p className="text-xs text-gray-600 mt-1">{template.category}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {template.stages.length} stages
                            </Badge>
                            {template.isGlobal && (
                              <Badge variant="default" className="text-xs">
                                <Globe className="w-3 h-3 mr-1" />
                                Global
                              </Badge>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Template Editor */}
          <div className="lg:col-span-2">
            {selectedTemplate ? (
              <TemplateEditor 
                template={selectedTemplate} 
                onAddStage={handleAddStage}
                onAddConcept={handleAddConcept}
                onUpdateTemplate={(template) => {
                  dispatch({ type: 'UPDATE_COURSE_TEMPLATE', payload: template });
                  setSelectedTemplate(template);
                }}
              />
            ) : (
              <Card className="glass-card h-96 flex items-center justify-center">
                <div className="text-center">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-medium text-gray-600">Select a template to edit</h3>
                  <p className="text-sm text-gray-500">Choose a course template from the list to start editing</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Create Template Dialog Component
function CreateTemplateDialog({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'beginner',
    estimatedDuration: '',
    isGlobal: true,
    tags: '',
    learningOutcomes: ''
  });

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      title: '',
      description: '',
      category: '',
      difficulty: 'beginner',
      estimatedDuration: '',
      isGlobal: true,
      tags: '',
      learningOutcomes: ''
    });
  };

  return (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle>Create New Course Template</DialogTitle>
        <DialogDescription>
          Create a reusable course template that can be deployed to multiple tenants
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="title">Course Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Advanced SQL Analytics"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Data Analysis">Data Analysis</SelectItem>
                <SelectItem value="Programming">Programming</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Business">Business</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe what students will learn in this course..."
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty Level</Label>
            <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="duration">Estimated Duration</Label>
            <Input
              id="duration"
              value={formData.estimatedDuration}
              onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
              placeholder="e.g., 4-6 weeks"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input
            id="tags"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            placeholder="e.g., SQL, Data, Analytics, Database"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="outcomes">Learning Outcomes (one per line)</Label>
          <Textarea
            id="outcomes"
            value={formData.learningOutcomes}
            onChange={(e) => setFormData({ ...formData, learningOutcomes: e.target.value })}
            placeholder="Write complex SQL queries&#10;Analyze large datasets&#10;Create data visualizations"
            rows={4}
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isGlobal"
            checked={formData.isGlobal}
            onChange={(e) => setFormData({ ...formData, isGlobal: e.target.checked })}
            className="rounded border-gray-300"
          />
          <Label htmlFor="isGlobal" className="text-sm">
            Make this template available to all tenants
          </Label>
        </div>
      </div>

      <DialogFooter>
        <Button onClick={handleSubmit} className="bg-gradient-to-r from-indigo-600 to-purple-600">
          Create Template
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// Template Editor Component
function TemplateEditor({ 
  template, 
  onAddStage, 
  onAddConcept,
  onUpdateTemplate 
}: { 
  template: CourseTemplate;
  onAddStage: (templateId: string, stageData: any) => void;
  onAddConcept: (stageId: string, conceptData: any) => void;
  onUpdateTemplate: (template: CourseTemplate) => void;
}) {
  const [isAddStageOpen, setIsAddStageOpen] = useState(false);
  const [isAddConceptOpen, setIsAddConceptOpen] = useState(false);
  const [selectedStageId, setSelectedStageId] = useState<string | null>(null);

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {template.isGlobal && <Globe className="w-5 h-5 text-blue-500" />}
              {template.title}
            </CardTitle>
            <CardDescription>{template.description}</CardDescription>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline">{template.category}</Badge>
              <Badge variant="outline">{template.difficulty}</Badge>
              <Badge variant="outline">
                <Clock className="w-3 h-3 mr-1" />
                {template.estimatedDuration}
              </Badge>
            </div>
          </div>
          <Dialog open={isAddStageOpen} onOpenChange={setIsAddStageOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Stage
              </Button>
            </DialogTrigger>
            <AddStageDialog 
              onSubmit={(data) => {
                onAddStage(template.id, data);
                setIsAddStageOpen(false);
              }} 
            />
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="stages" className="space-y-4">
          <TabsList>
            <TabsTrigger value="stages">Stages ({template.stages.length})</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="stages">
            <div className="space-y-4">
              {template.stages.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4" />
                  <p>No stages yet</p>
                  <p className="text-sm">Add your first learning stage to get started</p>
                </div>
              ) : (
                <Accordion type="single" collapsible className="space-y-2">
                  {template.stages.map((stage, index) => (
                    <AccordionItem key={stage.id} value={stage.id}>
                      <Card>
                        <AccordionTrigger className="px-4 py-3 hover:no-underline">
                          <div className="flex items-center gap-3 w-full">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm flex items-center justify-center">
                              {index + 1}
                            </div>
                            <div className="text-left flex-1">
                              <h4 className="font-medium">{stage.title}</h4>
                              <p className="text-sm text-gray-600">{stage.description}</p>
                            </div>
                            <Badge variant="outline">
                              {stage.concepts.length} concepts
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="px-4 pb-4 space-y-3">
                            {stage.concepts.map((concept) => {
                              const Icon = getConceptIcon(concept.type);
                              return (
                                <div key={concept.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                  <Icon className="w-4 h-4 text-indigo-600" />
                                  <div className="flex-1">
                                    <h5 className="font-medium text-sm">{concept.title}</h5>
                                    <div className="flex items-center gap-2 text-xs text-gray-600">
                                      <span>{concept.type}</span>
                                      <span>•</span>
                                      <span>{concept.duration}</span>
                                      {concept.aiPrompt && (
                                        <>
                                          <span>•</span>
                                          <Brain className="w-3 h-3" />
                                          <span>AI Enhanced</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                            
                            <Dialog open={isAddConceptOpen && selectedStageId === stage.id} onOpenChange={(open) => {
                              setIsAddConceptOpen(open);
                              if (open) setSelectedStageId(stage.id);
                            }}>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm" className="w-full">
                                  <Plus className="w-4 h-4 mr-2" />
                                  Add Concept
                                </Button>
                              </DialogTrigger>
                              <AddConceptDialog 
                                onSubmit={(data) => {
                                  onAddConcept(stage.id, data);
                                  setIsAddConceptOpen(false);
                                  setSelectedStageId(null);
                                }} 
                              />
                            </Dialog>
                          </div>
                        </AccordionContent>
                      </Card>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Version</Label>
                  <p className="text-sm text-gray-600">v{template.version}</p>
                </div>
                <div>
                  <Label>Last Updated</Label>
                  <p className="text-sm text-gray-600">
                    {new Date(template.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              {template.tags.length > 0 && (
                <div>
                  <Label>Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {template.learningOutcomes.length > 0 && (
                <div>
                  <Label>Learning Outcomes</Label>
                  <ul className="text-sm text-gray-600 mt-1 space-y-1">
                    {template.learningOutcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Target className="w-3 h-3 mt-0.5 text-green-600" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

// Add Stage Dialog Component
function AddStageDialog({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'beginner',
    estimatedDuration: '',
    learningObjectives: '',
    prerequisites: ''
  });

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      title: '',
      description: '',
      difficulty: 'beginner',
      estimatedDuration: '',
      learningObjectives: '',
      prerequisites: ''
    });
  };

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Add Learning Stage</DialogTitle>
        <DialogDescription>Create a new stage in the learning path</DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="stageTitle">Stage Title</Label>
          <Input
            id="stageTitle"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Advanced JOIN Operations"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="stageDescription">Description</Label>
          <Textarea
            id="stageDescription"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe what students will learn in this stage..."
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="stageDifficulty">Difficulty</Label>
            <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="stageDuration">Estimated Duration</Label>
            <Input
              id="stageDuration"
              value={formData.estimatedDuration}
              onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
              placeholder="e.g., 2-3 hours"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="objectives">Learning Objectives (one per line)</Label>
          <Textarea
            id="objectives"
            value={formData.learningObjectives}
            onChange={(e) => setFormData({ ...formData, learningObjectives: e.target.value })}
            placeholder="Understand INNER vs OUTER joins&#10;Write complex multi-table queries&#10;Optimize join performance"
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="prerequisites">Prerequisites (one per line)</Label>
          <Textarea
            id="prerequisites"
            value={formData.prerequisites}
            onChange={(e) => setFormData({ ...formData, prerequisites: e.target.value })}
            placeholder="Basic SELECT statements&#10;Understanding of database tables&#10;WHERE clause usage"
            rows={3}
          />
        </div>
      </div>

      <DialogFooter>
        <Button onClick={handleSubmit}>Add Stage</Button>
      </DialogFooter>
    </DialogContent>
  );
}

// Add Concept Dialog Component  
function AddConceptDialog({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    title: '',
    type: 'video',
    duration: '',
    youtubeUrl: '',
    description: '',
    content: '',
    summary: '',
    externalUrl: '',
    author: '',
    scenario: '',
    context: '',
    questions: '',
    solution: '',
    learningObjectives: '',
    difficulty: 'beginner',
    systemPrompt: '',
    aiContext: '',
    aiExamples: '',
    temperature: 0.7,
    maxTokens: 1000
  });

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      title: '',
      type: 'video',
      duration: '',
      youtubeUrl: '',
      description: '',
      content: '',
      summary: '',
      externalUrl: '',
      author: '',
      scenario: '',
      context: '',
      questions: '',
      solution: '',
      learningObjectives: '',
      difficulty: 'beginner',
      systemPrompt: '',
      aiContext: '',
      aiExamples: '',
      temperature: 0.7,
      maxTokens: 1000
    });
  };

  return (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Add Learning Concept</DialogTitle>
        <DialogDescription>Create a new learning concept with content and AI assistance</DialogDescription>
      </DialogHeader>
      
      <Tabs defaultValue="basic" className="space-y-4">
        <TabsList>
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="ai">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="conceptTitle">Concept Title</Label>
              <Input
                id="conceptTitle"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., INNER JOIN Explained"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="conceptType">Content Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="article">Article</SelectItem>
                  <SelectItem value="quiz">Quiz</SelectItem>
                  <SelectItem value="case-study">Case Study</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="conceptDuration">Duration</Label>
            <Input
              id="conceptDuration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g., 15 min"
            />
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          {formData.type === 'video' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="youtubeUrl">YouTube URL</Label>
                <Input
                  id="youtubeUrl"
                  value={formData.youtubeUrl}
                  onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="videoDescription">Video Description</Label>
                <Textarea
                  id="videoDescription"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe what students will learn from this video..."
                  rows={3}
                />
              </div>
            </>
          )}

          {formData.type === 'article' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="articleSummary">Article Summary</Label>
                <Textarea
                  id="articleSummary"
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="Brief summary of the article..."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="articleContent">Article Content</Label>
                <Textarea
                  id="articleContent"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Full article content or paste markdown..."
                  rows={6}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="externalUrl">External URL (optional)</Label>
                  <Input
                    id="externalUrl"
                    value={formData.externalUrl}
                    onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="author">Author (optional)</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Author name"
                  />
                </div>
              </div>
            </>
          )}

          {formData.type === 'case-study' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="scenario">Scenario</Label>
                <Textarea
                  id="scenario"
                  value={formData.scenario}
                  onChange={(e) => setFormData({ ...formData, scenario: e.target.value })}
                  placeholder="Describe the real-world scenario..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseContext">Context & Background</Label>
                <Textarea
                  id="caseContext"
                  value={formData.context}
                  onChange={(e) => setFormData({ ...formData, context: e.target.value })}
                  placeholder="Provide context and background information..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseQuestions">Questions (one per line)</Label>
                <Textarea
                  id="caseQuestions"
                  value={formData.questions}
                  onChange={(e) => setFormData({ ...formData, questions: e.target.value })}
                  placeholder="What SQL queries would you write?&#10;How would you optimize performance?&#10;What insights can you derive?"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseSolution">Solution</Label>
                <Textarea
                  id="caseSolution"
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  placeholder="Provide the complete solution with explanations..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caseObjectives">Learning Objectives (one per line)</Label>
                <Textarea
                  id="caseObjectives"
                  value={formData.learningObjectives}
                  onChange={(e) => setFormData({ ...formData, learningObjectives: e.target.value })}
                  placeholder="Apply JOIN concepts to real data&#10;Analyze business requirements&#10;Write efficient queries"
                  rows={3}
                />
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="systemPrompt">System Prompt</Label>
            <Textarea
              id="systemPrompt"
              value={formData.systemPrompt}
              onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
              placeholder="You are an expert SQL instructor helping students understand JOIN operations. Provide clear explanations with examples..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="aiContext">AI Context</Label>
            <Textarea
              id="aiContext"
              value={formData.aiContext}
              onChange={(e) => setFormData({ ...formData, aiContext: e.target.value })}
              placeholder="Additional context about the learning stage, prerequisites, and student background..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="aiExamples">Example Interactions (one per line)</Label>
            <Textarea
              id="aiExamples"
              value={formData.aiExamples}
              onChange={(e) => setFormData({ ...formData, aiExamples: e.target.value })}
              placeholder="Student: What's the difference between INNER and LEFT JOIN?&#10;AI: INNER JOIN returns only rows that have matching values in both tables..."
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="temperature">Temperature (0.0 - 1.0)</Label>
              <Input
                id="temperature"
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: parseFloat(e.target.value) })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxTokens">Max Tokens</Label>
              <Input
                id="maxTokens"
                type="number"
                value={formData.maxTokens}
                onChange={(e) => setFormData({ ...formData, maxTokens: parseInt(e.target.value) })}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <DialogFooter>
        <Button onClick={handleSubmit}>Add Concept</Button>
      </DialogFooter>
    </DialogContent>
  );
}