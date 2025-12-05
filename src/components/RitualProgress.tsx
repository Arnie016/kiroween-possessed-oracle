'use client';

import { motion } from 'framer-motion';

interface RitualProgressProps {
  stage: 'input' | 'detecting' | 'warmup' | 'recent_past' | 'twist' | 'complete';
}

const RITUAL_STAGES = [
  { key: 'input', label: 'Summon', progress: 0 },
  { key: 'detecting', label: 'Attune', progress: 16.6 },
  { key: 'warmup', label: 'Warmup', progress: 33.3 },
  { key: 'recent_past', label: 'Echoes', progress: 50 },
  { key: 'twist', label: 'The Turn', progress: 83.3 },
  { key: 'complete', label: 'Seal', progress: 100 },
];

export default function RitualProgress({ stage }: RitualProgressProps) {
  const currentStage = RITUAL_STAGES.find(s => s.key === stage) || RITUAL_STAGES[0];
  const currentIndex = RITUAL_STAGES.findIndex(s => s.key === stage);
  const isPossessed = stage === 'twist' || stage === 'complete';

  return (
    <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex flex-col items-center gap-2">
        {/* Circular Progress Ring */}
        <div className="relative w-24 h-24">
          {/* Background circle */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke={isPossessed ? '#7f1d1d' : '#4c1d95'}
              strokeWidth="4"
              fill="none"
              opacity="0.3"
            />
            {/* Progress circle */}
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke={isPossessed ? '#ef4444' : '#8b5cf6'}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 40}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
              animate={{ 
                strokeDashoffset: 2 * Math.PI * 40 * (1 - currentStage.progress / 100),
              }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
          </svg>

          {/* Center icon/number */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className={`text-2xl font-bold ${
                isPossessed ? 'text-red-500' : 'text-purple-400'
              }`}
              animate={{
                scale: isPossessed ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 0.5,
                repeat: isPossessed ? Infinity : 0,
              }}
            >
              {currentIndex + 1}
            </motion.div>
          </div>

          {/* Glow effect */}
          {isPossessed && (
            <motion.div
              className="absolute inset-0 rounded-full bg-red-500 blur-xl opacity-30"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
          )}
        </div>

        {/* Stage Label */}
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`px-4 py-2 rounded-full backdrop-blur-sm ${
            isPossessed 
              ? 'bg-red-900/50 border border-red-500' 
              : 'bg-purple-900/50 border border-purple-500'
          }`}
        >
          <p className={`text-sm font-bold tracking-wider ${
            isPossessed ? 'text-red-300' : 'text-purple-300'
          }`}>
            {currentStage.label.toUpperCase()}
          </p>
        </motion.div>

        {/* Stage dots */}
        <div className="flex gap-1.5 mt-1">
          {RITUAL_STAGES.map((s, i) => (
            <motion.div
              key={s.key}
              className={`w-1.5 h-1.5 rounded-full ${
                i <= currentIndex
                  ? isPossessed ? 'bg-red-500' : 'bg-purple-500'
                  : 'bg-gray-700'
              }`}
              animate={{
                scale: i === currentIndex ? [1, 1.5, 1] : 1,
              }}
              transition={{
                duration: 0.5,
                repeat: i === currentIndex ? Infinity : 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
