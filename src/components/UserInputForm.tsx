'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface UserInputFormProps {
  onSubmit: (data: any) => void;
}

export default function UserInputForm({ onSubmit }: UserInputFormProps) {
  const [birthSeason, setBirthSeason] = useState('fall');
  const [likes, setLikes] = useState<string[]>([]);
  const [recentChallenge, setRecentChallenge] = useState('');
  const [recentHighlight, setRecentHighlight] = useState('');
  const [intensity, setIntensity] = useState<'gentle' | 'spooky' | 'unhinged'>('spooky');

  const likeSuggestions = [
    'music', 'art', 'nature', 'gaming', 'reading', 'cooking',
    'photography', 'hiking', 'technology', 'mystery', 'creativity'
  ];

  const toggleLike = (like: string) => {
    if (likes.includes(like)) {
      setLikes(likes.filter(l => l !== like));
    } else if (likes.length < 3) {
      setLikes([...likes, like]);
    }
  };

  const quickFill = () => {
    const shuffled = [...likeSuggestions].sort(() => Math.random() - 0.5);
    setLikes(shuffled.slice(0, 3));
    setRecentChallenge('Navigating uncertainty and change');
    setRecentHighlight('A breakthrough moment of clarity');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onSubmit({
      birth_season: birthSeason,
      likes: likes.length > 0 ? likes : ['mystery', 'creativity', 'exploration'],
      recent_challenge: recentChallenge || 'facing uncertainty',
      recent_highlight: recentHighlight || 'a moment of clarity',
      intensity
    });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-4xl bg-black/60 backdrop-blur-md rounded-2xl p-6 border-2 border-purple-500 shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-purple-300">Tell the Oracle About Yourself</h2>
        <button
          type="button"
          onClick={quickFill}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-bold transition-colors"
        >
          ⚡ Quick Fill
        </button>
      </div>

      {/* Compact Grid Layout */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Intensity */}
          <div>
            <label className="block text-purple-300 font-bold mb-2 text-sm">
              🌙 Reading Intensity
            </label>
            <div className="flex gap-2">
              {(['gentle', 'spooky', 'unhinged'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setIntensity(level)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                    intensity === level
                      ? 'bg-purple-600 text-white scale-105'
                      : 'bg-purple-900/30 text-purple-300 hover:bg-purple-800/50'
                  }`}
                >
                  {level === 'gentle' && '🌙'}
                  {level === 'spooky' && '👻'}
                  {level === 'unhinged' && '💀'}
                </button>
              ))}
            </div>
          </div>

          {/* Birth Season */}
          <div>
            <label className="block text-purple-300 font-bold mb-2 text-sm">
              🌸 Birth Season
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'spring', emoji: '🌸', label: 'Spring' },
                { value: 'summer', emoji: '☀️', label: 'Summer' },
                { value: 'fall', emoji: '🍂', label: 'Fall' },
                { value: 'winter', emoji: '❄️', label: 'Winter' },
              ].map((season) => (
                <button
                  key={season.value}
                  type="button"
                  onClick={() => setBirthSeason(season.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                    birthSeason === season.value
                      ? 'bg-purple-600 text-white scale-105'
                      : 'bg-purple-900/30 text-purple-300 hover:bg-purple-800/50'
                  }`}
                >
                  {season.emoji} {season.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Challenge */}
          <div>
            <label className="block text-purple-300 font-bold mb-2 text-sm">
              🌑 Recent Challenge
            </label>
            <input
              type="text"
              value={recentChallenge}
              onChange={(e) => setRecentChallenge(e.target.value)}
              placeholder="A shadow you've wrestled with..."
              className="w-full px-3 py-2 bg-purple-900/30 border border-purple-500 rounded-lg text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
          </div>

          {/* Recent Highlight */}
          <div>
            <label className="block text-purple-300 font-bold mb-2 text-sm">
              ✨ Recent Highlight
            </label>
            <input
              type="text"
              value={recentHighlight}
              onChange={(e) => setRecentHighlight(e.target.value)}
              placeholder="A light you've kindled..."
              className="w-full px-3 py-2 bg-purple-900/30 border border-purple-500 rounded-lg text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
          </div>
        </div>

        {/* Right Column - Likes */}
        <div>
          <label className="block text-purple-300 font-bold mb-2 text-sm">
            💜 Three Things You Love ({likes.length}/3)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {likeSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => toggleLike(suggestion)}
                disabled={!likes.includes(suggestion) && likes.length >= 3}
                className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  likes.includes(suggestion)
                    ? 'bg-purple-600 text-white scale-105'
                    : likes.length >= 3
                    ? 'bg-gray-700/30 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-900/30 text-purple-300 hover:bg-purple-800/50'
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-700 hover:to-red-700 text-white font-bold rounded-lg shadow-lg transition-all text-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        🔮 Consult the Oracle
      </motion.button>

      <p className="text-center text-xs text-gray-400 mt-3">
        🔒 Your information is used only to generate your reading and is not stored.
      </p>
    </motion.form>
  );
}
