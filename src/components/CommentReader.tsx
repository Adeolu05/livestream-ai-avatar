'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, User, Clock } from 'lucide-react';

interface Comment {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  platform: 'youtube' | 'twitch' | 'custom';
}

interface CommentReaderProps {
  comments: Comment[];
  onCommentSelect: (comment: Comment) => void;
  isReading: boolean;
}

const CommentReader: React.FC<CommentReaderProps> = ({
  comments,
  onCommentSelect,
  isReading
}) => {
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const commentsEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (autoScroll) {
      scrollToBottom();
    }
  }, [comments, autoScroll]);

  const handleCommentClick = (comment: Comment) => {
    setSelectedComment(comment);
    onCommentSelect(comment);
  };

  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'youtube': return 'bg-red-500';
      case 'twitch': return 'bg-purple-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <MessageCircle className="w-6 h-6 mr-3 text-purple-400" />
          Live Comments
        </h3>
        <div className="flex items-center space-x-4">
          <label className="flex items-center text-sm text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
              className="mr-2 w-4 h-4 text-purple-500 bg-white/20 border-white/30 rounded focus:ring-purple-500 focus:ring-2"
            />
            Auto-scroll
          </label>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isReading ? 'bg-green-400 shadow-lg shadow-green-400/50' : 'bg-gray-500'}`} />
            <span className="text-sm text-gray-300">{isReading ? 'Processing' : 'Idle'}</span>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 max-h-96 overflow-y-auto">
        <div className="p-6 space-y-4">
          <AnimatePresence>
            {comments.map((comment) => (
              <motion.div
                key={comment.id}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedComment?.id === comment.id
                    ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 border-2 border-purple-400 shadow-lg shadow-purple-500/25'
                    : 'bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30'
                }`}
                onClick={() => handleCommentClick(comment)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-full ${getPlatformColor(comment.platform)} flex items-center justify-center shadow-lg`}>
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-semibold text-white truncate">
                        {comment.username}
                      </span>
                      <span className="text-xs text-gray-300 flex items-center bg-white/10 px-2 py-1 rounded-full">
                        <Clock className="w-3 h-3 mr-1" />
                        {formatTime(comment.timestamp)}
                      </span>
                    </div>
                    <p className="text-gray-200 text-sm break-words leading-relaxed">
                      {comment.message}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={commentsEndRef} />
        </div>
      </div>

      {/* Selected Comment Display */}
      {selectedComment && (
        <motion.div
          className="mt-6 p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl border border-purple-400/30 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="font-bold text-white mb-3 flex items-center">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
            Selected Comment
          </h4>
          <p className="text-gray-200 text-lg leading-relaxed mb-3">{selectedComment.message}</p>
          <p className="text-sm text-purple-300">
            by <span className="font-semibold">{selectedComment.username}</span> at {formatTime(selectedComment.timestamp)}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default CommentReader;
