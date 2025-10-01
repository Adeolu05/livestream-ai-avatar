'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

interface AvatarProps {
  isSpeaking: boolean;
  isListening: boolean;
  onToggleListening: () => void;
  onToggleSpeaking: () => void;
  message?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  isSpeaking,
  isListening,
  onToggleListening,
  onToggleSpeaking,
  message
}) => {
  const [eyeBlink, setEyeBlink] = useState(false);

  // Blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 150);
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Avatar Face */}
      <div className="relative">
        <motion.div
          className="w-40 h-40 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden"
          animate={{
            scale: isSpeaking ? [1, 1.05, 1] : 1,
            boxShadow: isSpeaking 
              ? ['0 0 0 0 rgba(168, 85, 247, 0.7)', '0 0 0 30px rgba(168, 85, 247, 0)', '0 0 0 0 rgba(168, 85, 247, 0)']
              : '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)'
          }}
          transition={{
            duration: 0.6,
            repeat: isSpeaking ? Infinity : 0,
            repeatType: 'reverse'
          }}
        >
          {/* Animated background pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-pulse"></div>
          
          {/* Eyes */}
          <div className="flex space-x-6 relative z-10">
            <motion.div
              className="w-6 h-6 bg-white rounded-full shadow-lg relative"
              animate={{
                scaleY: eyeBlink ? 0.1 : 1,
              }}
              transition={{ duration: 0.15 }}
            >
              <div className="absolute inset-1 bg-gradient-to-br from-gray-800 to-gray-600 rounded-full"></div>
              <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
            </motion.div>
            <motion.div
              className="w-6 h-6 bg-white rounded-full shadow-lg relative"
              animate={{
                scaleY: eyeBlink ? 0.1 : 1,
              }}
              transition={{ duration: 0.15 }}
            >
              <div className="absolute inset-1 bg-gradient-to-br from-gray-800 to-gray-600 rounded-full"></div>
              <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
            </motion.div>
          </div>
        </motion.div>

        {/* Speaking indicator */}
        <AnimatePresence>
          {isSpeaking && (
            <motion.div
              className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-400/50"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Volume2 className="w-4 h-4 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Listening indicator */}
        <AnimatePresence>
          {isListening && (
            <motion.div
              className="absolute -bottom-3 -left-3 w-8 h-8 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-red-400/50"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Mic className="w-4 h-4 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Message Display */}
      <AnimatePresence>
        {message && (
          <motion.div
            className="max-w-md p-6 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/30"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
          >
            <p className="text-white text-center font-medium leading-relaxed">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control Buttons */}
      <div className="flex space-x-4">
        <motion.button
          className={`p-4 rounded-2xl transition-all duration-300 ${
            isListening 
              ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/50' 
              : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border border-white/30'
          }`}
          onClick={onToggleListening}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </motion.button>

        <motion.button
          className={`p-4 rounded-2xl transition-all duration-300 ${
            isSpeaking 
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/50' 
              : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border border-white/30'
          }`}
          onClick={onToggleSpeaking}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isSpeaking ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </motion.button>
      </div>
    </div>
  );
};

export default Avatar;
