import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Check, ChevronsUpDown, X, Target, Brain, Globe, Zap } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const careerGoals = [
  'Data Analyst',
  'Software Developer', 
  'Product Manager',
  'Digital Marketer',
  'UI/UX Designer',
  'DevOps Engineer',
  'Cybersecurity Specialist',
  'Business Analyst'
];

const availableSkills = [
  'SQL', 'Python', 'JavaScript', 'React', 'Excel', 'Tableau', 'Power BI',
  'Machine Learning', 'AWS', 'Docker', 'Figma', 'Adobe XD', 'Google Analytics',
  'SEO', 'Social Media Marketing', 'Project Management', 'Agile', 'Scrum'
];

const languages = [
  { value: 'english', label: 'English' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'tamil', label: 'Tamil' }
];

const levels = [
  { value: 'beginner', label: 'Beginner', icon: Target },
  { value: 'intermediate', label: 'Intermediate', icon: Brain },
  { value: 'pro', label: 'Pro', icon: Zap }
];

export function SelectPathPage() {
  const { state, dispatch } = useApp();
  const [careerGoal, setCareerGoal] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [currentLevel, setCurrentLevel] = useState<'beginner' | 'intermediate' | 'pro'>('beginner');
  const [preferredLanguage, setPreferredLanguage] = useState<'english' | 'telugu' | 'hindi' | 'tamil'>('english');
  const [isCareerOpen, setIsCareerOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSkillToggle = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else if (selectedSkills.length < 3) {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = () => {
    if (!careerGoal || selectedSkills.length === 0) return;
    
    setIsSubmitting(true);
    
    const userSkills = {
      careerGoal,
      skills: selectedSkills,
      currentLevel,
      preferredLanguage,
      completedAt: new Date().toISOString()
    };

    // Save to mock store - in real app, save to Supabase
    // const { error } = await supabase.from('user_skills').insert([userSkills]);
    
    setTimeout(() => {
      dispatch({ type: 'SET_USER_SKILLS', payload: userSkills });
      if (state.user) {
        dispatch({ type: 'SET_USER', payload: { ...state.user, hasSkills: true } });
      }
      dispatch({ type: 'SET_PAGE', payload: 'loading' });
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="glass-card">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl gradient-text">Craft Your Learning Path</CardTitle>
            <CardDescription>
              Tell us about your goals and we'll create a personalized roadmap
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8">
            {/* Career Goal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3"
            >
              <Label className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-600" />
                Career Goal
              </Label>
              <Popover open={isCareerOpen} onOpenChange={setIsCareerOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={isCareerOpen}
                    className="w-full justify-between h-12"
                  >
                    {careerGoal || "Select your target career..."}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                  <Command>
                    <CommandInput placeholder="Search careers..." />
                    <CommandList>
                      <CommandEmpty>No career found.</CommandEmpty>
                      <CommandGroup>
                        {careerGoals.map((goal) => (
                          <CommandItem
                            key={goal}
                            value={goal}
                            onSelect={() => {
                              setCareerGoal(goal);
                              setIsCareerOpen(false);
                            }}
                          >
                            <Check
                              className={`mr-2 h-4 w-4 ${
                                careerGoal === goal ? "opacity-100" : "opacity-0"
                              }`}
                            />
                            {goal}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </motion.div>

            {/* Skills Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-3"
            >
              <Label className="text-lg flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                Skills to Master (Max 3)
              </Label>
              <div className="flex flex-wrap gap-2">
                {availableSkills.map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  const isDisabled = !isSelected && selectedSkills.length >= 3;
                  
                  return (
                    <Badge
                      key={skill}
                      variant={isSelected ? "default" : "outline"}
                      className={`cursor-pointer transition-all ${
                        isSelected 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700' 
                          : isDisabled 
                            ? 'opacity-50 cursor-not-allowed' 
                            : 'hover:bg-gray-100'
                      }`}
                      onClick={() => !isDisabled && handleSkillToggle(skill)}
                    >
                      {skill}
                      {isSelected && <X className="w-3 h-3 ml-1" />}
                    </Badge>
                  );
                })}
              </div>
              <p className="text-sm text-gray-500">
                Selected: {selectedSkills.length}/3
              </p>
            </motion.div>

            {/* Current Level */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3"
            >
              <Label className="text-lg">Current Level</Label>
              <div className="grid grid-cols-3 gap-3">
                {levels.map((level) => {
                  const Icon = level.icon;
                  return (
                    <Button
                      key={level.value}
                      variant={currentLevel === level.value ? "default" : "outline"}
                      className={`h-16 flex-col gap-2 ${
                        currentLevel === level.value 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600' 
                          : ''
                      }`}
                      onClick={() => setCurrentLevel(level.value as any)}
                    >
                      <Icon className="w-5 h-5" />
                      {level.label}
                    </Button>
                  );
                })}
              </div>
            </motion.div>

            {/* Language Preference */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3"
            >
              <Label className="text-lg flex items-center gap-2">
                <Globe className="w-5 h-5 text-green-600" />
                Preferred Language
              </Label>
              <Select value={preferredLanguage} onValueChange={(value: any) => setPreferredLanguage(value)}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                onClick={handleSubmit}
                disabled={!careerGoal || selectedSkills.length === 0 || isSubmitting}
                className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg"
              >
                {isSubmitting ? 'Creating Your Path...' : 'Start My Journey'}
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}