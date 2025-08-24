import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../contexts/AppContext';

const quotes = [
  "Crafting your personalized roadmap...",
  "Analyzing your learning preferences...", 
  "Preparing AI-powered recommendations...",
  "Setting up your skill tracking...",
  "Almost ready to begin your journey..."
];

export function LoadingScreen() {
  const { dispatch } = useApp();
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 800);

    const loadingTimeout = setTimeout(() => {
      dispatch({ type: 'SET_PAGE', payload: 'dashboard' });
    }, 3000);

    return () => {
      clearInterval(quoteInterval);
      clearTimeout(loadingTimeout);
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Blobs */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-20"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
      
      <motion.div
        className="absolute bottom-32 left-1/3 w-20 h-20 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-20"
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Main Content */}
      <div className="text-center z-10">
        {/* Rotating Logo */}
        <motion.div
          className="mb-8 flex justify-center"
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
            <motion.div
              className="w-8 h-8 bg-white rounded-full"
              animate={{ scale: [1, 0.8, 1] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>

        {/* Animated Quote */}
        <div className="h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h2
              key={currentQuote}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-2xl gradient-text font-medium"
            >
              {quotes[currentQuote]}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {quotes.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentQuote 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600' 
                  : 'bg-gray-300'
              }`}
              animate={{
                scale: index === currentQuote ? 1.2 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>

        {/* Loading Bar */}
        <motion.div
          className="w-64 h-1 bg-gray-200 rounded-full mx-auto mt-8 overflow-hidden"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
}