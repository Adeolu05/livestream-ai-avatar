'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Avatar from '@/components/Avatar';
import CommentReader from '@/components/CommentReader';
import TokenManager from '@/components/TokenManager';
import { MockAIService, AIResponse } from '@/services/aiService';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';

interface Comment {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  platform: 'youtube' | 'twitch' | 'custom';
}

export default function Home() {
  // State management
  const [comments, setComments] = useState<Comment[]>([]);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [tokens, setTokens] = useState(1000);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<string>('');
  const [aiService] = useState(() => new MockAIService()); // Use MockAIService for demo

  // Speech synthesis
  const { speak, speaking, cancel } = useSpeechSynthesis();

  // Generate mock comments for demo
  const generateMockComments = useCallback(() => {
    const mockComments: Comment[] = [
      {
        id: '1',
        username: 'StreamFan123',
        message: 'This is amazing! Love the AI avatar!',
        timestamp: new Date(Date.now() - 30000),
        platform: 'youtube'
      },
      {
        id: '2',
        username: 'GamerPro',
        message: 'Can the AI play games with us?',
        timestamp: new Date(Date.now() - 25000),
        platform: 'twitch'
      },
      {
        id: '3',
        username: 'TechLover',
        message: 'How does the token system work?',
        timestamp: new Date(Date.now() - 20000),
        platform: 'youtube'
      },
      {
        id: '4',
        username: 'CoolUser',
        message: 'This is so cool! 🤖',
        timestamp: new Date(Date.now() - 15000),
        platform: 'custom'
      },
      {
        id: '5',
        username: 'AIEnthusiast',
        message: 'What can this AI do?',
        timestamp: new Date(Date.now() - 10000),
        platform: 'twitch'
      }
    ];
    setComments(mockComments);
  }, []);

  // Initialize with mock data
  useEffect(() => {
    generateMockComments();
    
    // Add new comments periodically for demo
    const interval = setInterval(() => {
      const newComment: Comment = {
        id: Date.now().toString(),
        username: `User${Math.floor(Math.random() * 1000)}`,
        message: [
          'Hello AI!',
          'This is so cool!',
          'Can you help me?',
          'Amazing technology!',
          'What do you think?',
          'Great stream!',
          'Love this feature!',
          'How are you?',
          'This is awesome!',
          'Keep it up!'
        ][Math.floor(Math.random() * 10)],
        timestamp: new Date(),
        platform: (['youtube', 'twitch', 'custom'] as const)[Math.floor(Math.random() * 3)]
      };
      
      setComments(prev => [...prev, newComment]);
    }, 8000);

    return () => clearInterval(interval);
  }, [generateMockComments]);

  // Handle comment selection and AI processing
  const handleCommentSelect = async (comment: Comment) => {
    if (tokens < 10) {
      alert('Not enough tokens! Please add more tokens to continue.');
      return;
    }

    setSelectedComment(comment);
    setIsProcessing(true);
    setCurrentMessage('');

    try {
      const response: AIResponse = await aiService.processComment(comment.message);
      
      setCurrentMessage(response.message);
      setTokens(prev => prev - response.tokensUsed);

      if (response.shouldSpeak) {
        setIsSpeaking(true);
        speak({
          text: response.message,
          onEnd: () => setIsSpeaking(false)
        });
      }
    } catch (error) {
      console.error('Error processing comment:', error);
      setCurrentMessage('Sorry, I had trouble processing that comment.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle listening toggle
  const handleToggleListening = () => {
    setIsListening(!isListening);
    if (isSpeaking) {
      cancel();
      setIsSpeaking(false);
    }
  };

  // Handle speaking toggle
  const handleToggleSpeaking = () => {
    if (isSpeaking) {
      cancel();
      setIsSpeaking(false);
    } else if (currentMessage) {
      setIsSpeaking(true);
      speak({
        text: currentMessage,
        onEnd: () => setIsSpeaking(false)
      });
    }
  };

  // Update speaking state based on speech synthesis
  useEffect(() => {
    setIsSpeaking(speaking);
  }, [speaking]);

  // Dynamic page title based on AI state
  useEffect(() => {
    const baseTitle = "Live Stream AI Avatar";
    let title = baseTitle;
    
    if (isSpeaking) {
      title = "🤖 AI Speaking - " + baseTitle;
    } else if (isListening) {
      title = "👂 AI Listening - " + baseTitle;
    } else if (isProcessing) {
      title = "⚡ AI Processing - " + baseTitle;
    } else if (selectedComment) {
      title = "💬 Comment Selected - " + baseTitle;
    }
    
    document.title = title;
  }, [isSpeaking, isListening, isProcessing, selectedComment]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.h1 
            className="text-6xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4"
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ backgroundSize: '200% 200%' }}
          >
            Live Stream AI Avatar
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-300 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Interactive AI that reads and responds to live stream comments
          </motion.p>
          <motion.div 
            className="mt-6 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">Live Demo Active</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Avatar Section */}
          <motion.div
            className="lg:col-span-1 flex justify-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
              <Avatar
                isSpeaking={isSpeaking}
                isListening={isListening}
                onToggleListening={handleToggleListening}
                onToggleSpeaking={handleToggleSpeaking}
                message={currentMessage}
              />
            </div>
          </motion.div>

          {/* Comments Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
              <CommentReader
                comments={comments}
                onCommentSelect={handleCommentSelect}
                isReading={isProcessing}
              />
            </div>
          </motion.div>
        </div>

        {/* Token Manager */}
        <motion.div
          className="mt-8 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
            <TokenManager
              tokens={tokens}
              onTokenUpdate={setTokens}
              isProcessing={isProcessing}
            />
          </div>
        </motion.div>

        {/* Status Bar */}
        <motion.div
          className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-400 shadow-lg shadow-red-400/50' : 'bg-gray-500'}`} />
                <span className="text-white font-medium">Listening: {isListening ? 'ON' : 'OFF'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-green-400 shadow-lg shadow-green-400/50' : 'bg-gray-500'}`} />
                <span className="text-white font-medium">Speaking: {isSpeaking ? 'ON' : 'OFF'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isProcessing ? 'bg-blue-400 shadow-lg shadow-blue-400/50' : 'bg-gray-500'}`} />
                <span className="text-white font-medium">Processing: {isProcessing ? 'ON' : 'OFF'}</span>
              </div>
            </div>
            <div className="text-right text-white">
              <div className="font-medium">Comments: <span className="text-purple-300">{comments.length}</span></div>
              <div className="font-medium">Selected: <span className="text-purple-300">{selectedComment ? selectedComment.username : 'None'}</span></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}