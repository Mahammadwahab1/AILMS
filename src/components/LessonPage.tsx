import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { ChevronLeft, Play, BookOpen, MessageCircle, FileText, HelpCircle, Clock, CheckCircle, Send, ArrowLeft, PlayCircle, CheckCheck, SkipForward } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ArticleViewer } from './ArticleViewer';

// Mock lesson data
const mockLessonData = {
  'sql-basics': {
    title: 'SQL Basics',
    description: 'Learn fundamental SQL concepts and syntax',
    videos: [
      { id: 'v1', title: 'Introduction to Databases', youtubeId: 'HXV3zeQKqGY', duration: '15:30', isWatched: false },
      { id: 'v2', title: 'SQL Syntax Overview', youtubeId: 'HXV3zeQKqGY', duration: '12:45', isWatched: false },
      { id: 'v3', title: 'Basic SELECT Statements', youtubeId: 'HXV3zeQKqGY', duration: '18:20', isWatched: false },
      { id: 'v4', title: 'Understanding Data Types', youtubeId: 'HXV3zeQKqGY', duration: '14:15', isWatched: false },
    ],
    articles: [
      { id: 'a1', title: 'SQL Fundamentals Guide', summary: 'A comprehensive introduction to SQL basics and database concepts.', readTime: '8 min', isRead: false },
      { id: 'a2', title: 'Database Design Principles', summary: 'Learn how to design efficient and scalable database structures.', readTime: '12 min', isRead: false },
      { id: 'a3', title: 'SQL Best Practices', summary: 'Essential tips for writing clean and efficient SQL queries.', readTime: '6 min', isRead: false },
      { id: 'a4', title: 'Common SQL Mistakes', summary: 'Avoid these frequent pitfalls when learning SQL.', readTime: '10 min', isRead: false },
      { id: 'a5', title: 'SQL vs NoSQL', summary: 'Understanding when to use SQL databases vs NoSQL alternatives.', readTime: '15 min', isRead: false },
      { id: 'a6', title: 'Database Normalization', summary: 'Learn the principles of organizing data efficiently.', readTime: '18 min', isRead: false },
      { id: 'a7', title: 'SQL Performance Tips', summary: 'Optimize your queries for better performance.', readTime: '14 min', isRead: false },
    ],
    quiz: {
      questions: [
        {
          id: 'q1',
          question: 'What does SQL stand for?',
          options: ['Structured Query Language', 'Sequential Query Language', 'Standard Query Language', 'System Query Language'],
          correctAnswer: 0,
          explanation: 'SQL stands for Structured Query Language, which is used to communicate with databases.'
        },
        {
          id: 'q2',
          question: 'Which SQL command is used to retrieve data from a database?',
          options: ['GET', 'FETCH', 'SELECT', 'RETRIEVE'],
          correctAnswer: 2,
          explanation: 'SELECT is the primary command used to retrieve data from database tables.'
        },
        {
          id: 'q3',
          question: 'What is a primary key in a database table?',
          options: ['The first column', 'A unique identifier for each row', 'The most important data', 'A password'],
          correctAnswer: 1,
          explanation: 'A primary key uniquely identifies each row in a database table.'
        },
        {
          id: 'q4',
          question: 'Which clause is used to filter records in SQL?',
          options: ['FILTER', 'WHERE', 'HAVING', 'IF'],
          correctAnswer: 1,
          explanation: 'The WHERE clause is used to filter records based on specific conditions.'
        },
        {
          id: 'q5',
          question: 'What does CRUD stand for in database operations?',
          options: ['Create, Read, Update, Delete', 'Connect, Retrieve, Upload, Download', 'Copy, Remove, Undo, Debug', 'Code, Run, Update, Deploy'],
          correctAnswer: 0,
          explanation: 'CRUD represents the four basic operations: Create, Read, Update, and Delete.'
        }
      ]
    },
    caseStudy: {
      scenario: 'You work for an e-commerce company and need to analyze customer data. The database contains three tables: customers, orders, and products. Your manager wants to understand customer purchasing patterns.',
      questions: [
        'How would you find the top 5 customers by total purchase amount?',
        'What query would show products that have never been ordered?',
        'How would you calculate the average order value per customer?'
      ],
      solution: `
        1. Top 5 customers by purchase amount:
        SELECT c.customer_name, SUM(o.total_amount) as total_spent
        FROM customers c
        JOIN orders o ON c.customer_id = o.customer_id
        GROUP BY c.customer_id, c.customer_name
        ORDER BY total_spent DESC
        LIMIT 5;

        2. Products never ordered:
        SELECT p.product_name
        FROM products p
        LEFT JOIN order_items oi ON p.product_id = oi.product_id
        WHERE oi.product_id IS NULL;

        3. Average order value per customer:
        SELECT c.customer_name, AVG(o.total_amount) as avg_order_value
        FROM customers c
        JOIN orders o ON c.customer_id = o.customer_id
        GROUP BY c.customer_id, c.customer_name;
      `,
      isCompleted: false
    }
  }
};

export function LessonPage() {
  const { state, dispatch } = useApp();
  const { currentStage, currentSkill } = state;
  const [activeTab, setActiveTab] = useState('videos');
  const [currentVideoId, setCurrentVideoId] = useState('v1'); // Default to first video
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [watchedVideos, setWatchedVideos] = useState<string[]>([]);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hi! I\'m here to help you understand SQL basics. Ask me about JOIN vs UNION, database relationships, or any other SQL concepts!' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showCaseSolution, setShowCaseSolution] = useState(false);

  if (!currentStage || !currentSkill) {
    return null;
  }

  const lessonData = mockLessonData[currentStage as keyof typeof mockLessonData];
  if (!lessonData) {
    return <div>Lesson data not found</div>;
  }

  const handleBackToRoadmap = () => {
    dispatch({ type: 'SET_CURRENT_STAGE', payload: null });
    dispatch({ type: 'SET_PAGE', payload: 'roadmap' });
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages(prev => [...prev, 
      { role: 'user', content: chatInput },
      { role: 'assistant', content: 'Great question! Let me explain that concept. In a real implementation, this would connect to an AI assistant API to provide intelligent responses about SQL concepts.' }
    ]);
    setChatInput('');
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    // Calculate score and potentially update progress
  };

  const getQuizScore = () => {
    const correct = Object.entries(quizAnswers).filter(([questionId, answer]) => {
      const question = lessonData.quiz.questions.find(q => q.id === questionId);
      return question && question.correctAnswer === answer;
    }).length;
    return Math.round((correct / lessonData.quiz.questions.length) * 100);
  };

  const handleMarkVideoComplete = (videoId: string) => {
    setWatchedVideos(prev => 
      prev.includes(videoId) ? prev : [...prev, videoId]
    );
  };

  const getCurrentVideo = () => {
    return lessonData.videos.find(v => v.id === currentVideoId) || lessonData.videos[0];
  };

  const getSuggestedVideos = () => {
    return lessonData.videos.filter(v => v.id !== currentVideoId).slice(0, 4);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button variant="outline" onClick={handleBackToRoadmap}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Roadmap
          </Button>
          
          <div className="flex-1">
            <h1 className="text-3xl gradient-text font-bold">
              {lessonData.title}
            </h1>
            <p className="text-gray-600 mt-1">{lessonData.description}</p>
          </div>
          
          <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500">
            {currentSkill.toUpperCase()}
          </Badge>
        </motion.div>

        {/* Lesson Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Videos
              </TabsTrigger>
              <TabsTrigger value="articles" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Articles
              </TabsTrigger>
              <TabsTrigger value="chat" className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="case-study" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Case Study
              </TabsTrigger>
              <TabsTrigger value="quiz" className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                Quiz
              </TabsTrigger>
            </TabsList>

            {/* Videos Tab */}
            <TabsContent value="videos" className="space-y-8">
              {/* Main Video Player */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <Card className="glass-card overflow-hidden">
                  {/* Video Player */}
                  <div className="aspect-video bg-gray-900 relative overflow-hidden">
                    <iframe
                      src={`https://www.youtube.com/embed/${getCurrentVideo().youtubeId}?autoplay=0&rel=0`}
                      title={getCurrentVideo().title}
                      className="w-full h-full"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                    {watchedVideos.includes(getCurrentVideo().id) && (
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Completed
                      </div>
                    )}
                  </div>
                  
                  {/* Video Info & Controls */}
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold gradient-text mb-2">
                            {getCurrentVideo().title}
                          </h2>
                          <div className="flex items-center gap-4 text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{getCurrentVideo().duration}</span>
                            </div>
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              Video {lessonData.videos.findIndex(v => v.id === getCurrentVideo().id) + 1} of {lessonData.videos.length}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      {/* CTA Buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                        {!watchedVideos.includes(getCurrentVideo().id) ? (
                          <Button 
                            onClick={() => handleMarkVideoComplete(getCurrentVideo().id)}
                            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200"
                          >
                            <CheckCheck className="w-4 h-4 mr-2" />
                            Mark as Completed
                          </Button>
                        ) : (
                          <Button 
                            variant="outline" 
                            className="border-green-200 text-green-700 bg-green-50 cursor-default"
                            disabled
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Completed
                          </Button>
                        )}
                        
                        {/* Next Video Button */}
                        {(() => {
                          const currentIndex = lessonData.videos.findIndex(v => v.id === getCurrentVideo().id);
                          const nextVideo = lessonData.videos[currentIndex + 1];
                          return nextVideo ? (
                            <Button 
                              variant="outline"
                              onClick={() => setCurrentVideoId(nextVideo.id)}
                              className="border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                            >
                              <SkipForward className="w-4 h-4 mr-2" />
                              Next Video
                            </Button>
                          ) : null;
                        })()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Video Suggestions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Continue Learning
                  </h3>
                  <Badge variant="outline" className="text-gray-600">
                    {getSuggestedVideos().length} more videos
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {getSuggestedVideos().map((video, index) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="cursor-pointer group"
                      onClick={() => setCurrentVideoId(video.id)}
                    >
                      <Card className="glass-card hover:shadow-lg transition-all duration-200 transform group-hover:scale-[1.02]">
                        <div className="aspect-video bg-gray-900 rounded-t-lg relative overflow-hidden">
                          <img
                            src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                            alt={video.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 group-hover:bg-white transition-colors">
                              <PlayCircle className="w-8 h-8 text-indigo-600" />
                            </div>
                          </div>
                          {watchedVideos.includes(video.id) && (
                            <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h4 className="font-medium text-sm mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                            {video.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            {video.duration}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-4">
              {selectedArticle ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <Button
                    variant="outline"
                    onClick={() => setSelectedArticle(null)}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Articles
                  </Button>
                  
                  <ArticleViewer
                    article={lessonData.articles.find(a => a.id === selectedArticle)!}
                    onClose={() => setSelectedArticle(null)}
                  />
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {lessonData.articles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card 
                        className="glass-card hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:scale-[1.02]"
                        onClick={() => setSelectedArticle(article.id)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-2 group-hover:text-indigo-600 transition-colors">
                                {article.title}
                              </h3>
                              <p className="text-gray-600 mb-3 line-clamp-2">{article.summary}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {article.readTime} read
                                </div>
                                <Badge variant="outline">Article</Badge>
                                <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200">
                                  AI Summary Available
                                </Badge>
                              </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                              {article.isRead && <CheckCircle className="w-6 h-6 text-green-600" />}
                              <div className="text-xs text-gray-400">Click to read</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Chat Tab */}
            <TabsContent value="chat" className="space-y-4">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-indigo-600" />
                    AI Learning Assistant
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    Ask about this stage's concepts (e.g., <em>JOIN vs UNION</em>)
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="h-96 overflow-y-auto mb-4 space-y-4 p-4 bg-gray-50 rounded-lg">
                    {chatMessages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.role === 'user'
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white border border-gray-200'
                          }`}
                        >
                          {message.content}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask a question about SQL..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <Button onClick={handleSendMessage} className="px-4">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Case Study Tab */}
            <TabsContent value="case-study" className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Real-World Scenario</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold mb-2">Scenario</h3>
                    <p className="text-gray-700">{lessonData.caseStudy.scenario}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-4">Reflection Questions</h3>
                    <div className="space-y-3">
                      {lessonData.caseStudy.questions.map((question, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <p className="font-medium">{index + 1}. {question}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <Button
                      onClick={() => setShowCaseSolution(!showCaseSolution)}
                      variant={showCaseSolution ? "outline" : "default"}
                      className="bg-gradient-to-r from-green-500 to-emerald-500"
                    >
                      {showCaseSolution ? 'Hide Solution' : 'Reveal Solution'}
                    </Button>
                  </div>
                  
                  {showCaseSolution && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-green-50 border border-green-200 rounded-lg"
                    >
                      <h3 className="font-semibold mb-2">Solution</h3>
                      <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                        {lessonData.caseStudy.solution}
                      </pre>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Quiz Tab */}
            <TabsContent value="quiz" className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Knowledge Check</CardTitle>
                  <p className="text-gray-600">Test your understanding of the concepts</p>
                </CardHeader>
                <CardContent>
                  {!quizSubmitted ? (
                    <div className="space-y-6">
                      {lessonData.quiz.questions.map((question, index) => (
                        <div key={question.id} className="space-y-3">
                          <h3 className="font-semibold">
                            {index + 1}. {question.question}
                          </h3>
                          <RadioGroup
                            value={quizAnswers[question.id]?.toString()}
                            onValueChange={(value) => 
                              setQuizAnswers(prev => ({ ...prev, [question.id]: parseInt(value) }))
                            }
                          >
                            {question.options.map((option, optionIndex) => (
                              <div key={optionIndex} className="flex items-center space-x-2">
                                <RadioGroupItem value={optionIndex.toString()} id={`${question.id}-${optionIndex}`} />
                                <Label htmlFor={`${question.id}-${optionIndex}`}>{option}</Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </div>
                      ))}
                      
                      <Button
                        onClick={handleQuizSubmit}
                        disabled={Object.keys(quizAnswers).length < lessonData.quiz.questions.length}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600"
                      >
                        Submit Quiz
                      </Button>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center space-y-6"
                    >
                      <div className="text-6xl gradient-text font-bold">
                        {getQuizScore()}%
                      </div>
                      <p className="text-xl">
                        {getQuizScore() >= 80 ? '🎉 Excellent work!' : '📚 Keep practicing!'}
                      </p>
                      
                      <div className="space-y-4 text-left">
                        {lessonData.quiz.questions.map((question, index) => {
                          const userAnswer = quizAnswers[question.id];
                          const isCorrect = userAnswer === question.correctAnswer;
                          
                          return (
                            <div key={question.id} className={`p-4 rounded-lg border ${
                              isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                            }`}>
                              <h4 className="font-semibold mb-2">
                                {index + 1}. {question.question}
                              </h4>
                              <p className="text-sm">
                                <strong>Your answer:</strong> {question.options[userAnswer]}
                              </p>
                              {!isCorrect && (
                                <p className="text-sm text-green-700">
                                  <strong>Correct answer:</strong> {question.options[question.correctAnswer]}
                                </p>
                              )}
                              <p className="text-sm text-gray-600 mt-2">
                                {question.explanation}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="flex gap-4 justify-center">
                        <Button
                          onClick={() => {
                            setQuizSubmitted(false);
                            setQuizAnswers({});
                          }}
                          variant="outline"
                        >
                          Retry Quiz
                        </Button>
                        <Button className="bg-gradient-to-r from-indigo-600 to-purple-600">
                          Continue Learning
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}