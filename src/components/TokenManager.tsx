'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Coins, Zap, AlertCircle, CheckCircle } from 'lucide-react';

interface TokenManagerProps {
  tokens: number;
  onTokenUpdate: (tokens: number) => void;
  isProcessing: boolean;
}

const TokenManager: React.FC<TokenManagerProps> = ({
  tokens,
  onTokenUpdate,
  isProcessing
}) => {
  const [showAddTokens, setShowAddTokens] = useState(false);
  const [addAmount, setAddAmount] = useState(100);

  const addTokens = (amount: number) => {
    onTokenUpdate(tokens + amount);
    setShowAddTokens(false);
  };

  const getTokenStatus = () => {
    if (tokens > 100) return { color: 'text-green-600', icon: CheckCircle, message: 'Plenty of tokens!' };
    if (tokens > 50) return { color: 'text-yellow-600', icon: AlertCircle, message: 'Running low' };
    return { color: 'text-red-600', icon: AlertCircle, message: 'Very low!' };
  };

  const status = getTokenStatus();
  const StatusIcon = status.icon;

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <Coins className="w-7 h-7 mr-3 text-yellow-400" />
          Token Balance
        </h3>
        <motion.button
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-purple-500/25 font-semibold"
          onClick={() => setShowAddTokens(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Add Tokens
        </motion.button>
      </div>

      {/* Token Display */}
      <div className="text-center mb-8">
        <motion.div
          className="text-5xl font-black bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent mb-3"
          animate={{ scale: isProcessing ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 0.5, repeat: isProcessing ? Infinity : 0 }}
        >
          {tokens.toLocaleString()}
        </motion.div>
        <div className={`flex items-center justify-center space-x-2 ${status.color}`}>
          <StatusIcon className="w-5 h-5" />
          <span className="font-semibold">{status.message}</span>
        </div>
      </div>

      {/* Usage Indicator */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-300 mb-3">
          <span className="font-medium">Usage</span>
          <span className="font-medium">{isProcessing ? 'Processing...' : 'Idle'}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 h-3 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: isProcessing ? '100%' : '0%' }}
            transition={{ duration: 2, repeat: isProcessing ? Infinity : 0 }}
          />
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[50, 100, 200].map((amount) => (
          <motion.button
            key={amount}
            className="p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/30"
            onClick={() => addTokens(amount)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center justify-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="font-semibold text-white">+{amount}</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Add Tokens Modal */}
      {showAddTokens && (
        <motion.div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-96 max-w-md mx-4 border border-white/20 shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h4 className="text-2xl font-bold text-white mb-6 text-center">Add Tokens</h4>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Amount
              </label>
              <input
                type="number"
                value={addAmount}
                onChange={(e) => setAddAmount(Number(e.target.value))}
                className="w-full p-4 bg-white/20 border border-white/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                min="1"
                max="1000"
                placeholder="Enter amount"
              />
            </div>
            <div className="flex space-x-4">
              <button
                className="flex-1 px-6 py-3 bg-white/20 text-white rounded-xl hover:bg-white/30 transition-all duration-300 font-semibold"
                onClick={() => setShowAddTokens(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg shadow-purple-500/25"
                onClick={() => addTokens(addAmount)}
              >
                Add {addAmount} Tokens
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Token Usage Info */}
      <div className="text-xs text-gray-400 space-y-2 bg-white/5 rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
          <span>Each AI response costs ~10-50 tokens</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
          <span>Tokens refresh every hour</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-pink-400 rounded-full"></div>
          <span>Premium users get bonus tokens</span>
        </div>
      </div>
    </div>
  );
};

export default TokenManager;
