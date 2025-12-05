'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface OracleCharacterProps {
  stage: 'idle' | 'detecting' | 'reading' | 'possessed' | 'complete';
  userAction?: string;
}

export default function OracleCharacter({ stage, userAction = '' }: OracleCharacterProps) {
  const isPossessed = stage === 'possessed';
  const isSpeaking = stage === 'reading' || isPossessed;
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [blinkState, setBlinkState] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [bounceCount, setBounceCount] = useState(0);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [randomQuip, setRandomQuip] = useState('');
  
  const sarcasticQuips = [
    "Is this thing on?",
    "I've seen better handwriting from a chicken",
    "The spirits are judging you rn",
    "This is fine. Everything is fine.",
    "Do I get overtime for this?",
    "The spirits say... wait, what?",
    "I should've been a dentist",
    "Your aura is... interesting",
    "The crystal ball is buffering...",
    "Mercury is in Gatorade or whatever"
  ];
  
  // Eye tracking effect - react to user actions
  useEffect(() => {
    // React to user waving
    if (userAction === 'waving') {
      setEyePosition({ x: 8, y: 0 }); // Look to the side
      setTimeout(() => setEyePosition({ x: -8, y: 0 }), 200);
      setTimeout(() => setEyePosition({ x: 8, y: 0 }), 400);
      setTimeout(() => setEyePosition({ x: 0, y: 0 }), 600);
    }
  }, [userAction]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (userAction !== 'waving') {
        setEyePosition({
          x: (Math.random() - 0.5) * 12,
          y: (Math.random() - 0.5) * 10,
        });
      }
    }, isPossessed ? 300 : 1500);
    
    return () => clearInterval(interval);
  }, [isPossessed, userAction]);

  // Blinking
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinkState(true);
      setTimeout(() => setBlinkState(false), 120);
    }, 2000 + Math.random() * 2000);
    
    return () => clearInterval(interval);
  }, []);

  // Simulate volume level when speaking
  useEffect(() => {
    if (isSpeaking) {
      const interval = setInterval(() => {
        setVolumeLevel(Math.random() * 100);
      }, 100);
      
      return () => clearInterval(interval);
    } else {
      setVolumeLevel(0);
    }
  }, [isSpeaking]);
  
  // Random sarcastic quips during reading
  useEffect(() => {
    if (stage === 'reading' && !isPossessed) {
      const interval = setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance every 5 seconds
          const quip = sarcasticQuips[Math.floor(Math.random() * sarcasticQuips.length)];
          setRandomQuip(quip);
          setTimeout(() => setRandomQuip(''), 3000);
        }
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [stage, isPossessed]);

  // Handle tap/click interaction
  const handleTap = () => {
    setIsHappy(true);
    setBounceCount(prev => prev + 1);
    
    // Play a fun sound
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Random playful notes
      const notes = [523.25, 587.33, 659.25, 783.99]; // C, D, E, G
      oscillator.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
      // Ignore audio errors
    }
    
    setTimeout(() => setIsHappy(false), 800);
  };
  
  return (
    <div className="relative w-56 h-56">
      {/* Volume indicator rings when speaking */}
      {isSpeaking && (
        <>
          <motion.div
            className={`absolute inset-0 rounded-full border-4 ${
              isPossessed ? 'border-red-500' : 'border-purple-500'
            }`}
            animate={{
              scale: [1, 1.2 + volumeLevel / 500, 1],
              opacity: [0.6, 0.2, 0.6],
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className={`absolute inset-0 rounded-full border-2 ${
              isPossessed ? 'border-red-400' : 'border-purple-400'
            }`}
            animate={{
              scale: [1, 1.3 + volumeLevel / 400, 1],
              opacity: [0.4, 0.1, 0.4],
            }}
            transition={{ duration: 0.4, delay: 0.1 }}
          />
        </>
      )}

      {/* Animated glow */}
      <motion.div
        className="absolute inset-0 rounded-full blur-3xl"
        animate={{
          background: isPossessed
            ? [
                'radial-gradient(circle, rgba(139, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.2) 70%)',
                'radial-gradient(circle, rgba(255, 0, 0, 0.7) 0%, rgba(139, 0, 0, 0.4) 70%)',
                'radial-gradient(circle, rgba(139, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.2) 70%)',
              ]
            : [
                'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(76, 29, 149, 0.1) 70%)',
                'radial-gradient(circle, rgba(168, 85, 247, 0.6) 0%, rgba(147, 51, 234, 0.2) 70%)',
                'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(76, 29, 149, 0.1) 70%)',
              ],
          scale: [1, 1.15 + volumeLevel / 1000, 1],
        }}
        transition={{ duration: isPossessed ? 0.8 : 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* SVG Character - Interactive */}
      <motion.svg
        viewBox="0 0 320 320"
        className="relative w-full h-full cursor-pointer"
        style={{ filter: 'drop-shadow(0 15px 40px rgba(0, 0, 0, 0.6))' }}
        onClick={handleTap}
        animate={{
          y: isHappy ? [0, -20, 0] : 0,
          rotate: isHappy ? [0, -5, 5, -5, 0] : 0,
        }}
        transition={{
          duration: 0.6,
          ease: 'easeOut',
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <defs>
          {/* Face gradient */}
          <radialGradient id={isPossessed ? 'faceGradPossessed' : 'faceGrad'}>
            <stop offset="0%" stopColor={isPossessed ? '#8B0000' : '#8B5CF6'} />
            <stop offset="70%" stopColor={isPossessed ? '#450000' : '#6366F1'} />
            <stop offset="100%" stopColor={isPossessed ? '#000000' : '#4C1D95'} />
          </radialGradient>

          {/* Eye gradient */}
          <radialGradient id={isPossessed ? 'eyeGradPossessed' : 'eyeGrad'}>
            <stop offset="0%" stopColor={isPossessed ? '#FF0000' : '#4C1D95'} />
            <stop offset="100%" stopColor={isPossessed ? '#8B0000' : '#1E1B4B'} />
          </radialGradient>

          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Possessed glow */}
          <filter id="possessedGlow">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Wizard Hat */}
        <g>
          {/* Hat cone */}
          <motion.path
            d="M 160 20 L 100 80 L 220 80 Z"
            fill={isPossessed ? 'url(#faceGradPossessed)' : 'url(#faceGrad)'}
            stroke={isPossessed ? '#8B0000' : '#4C1D95'}
            strokeWidth="3"
            filter="url(#glow)"
            animate={{
              d: isHappy 
                ? 'M 160 15 L 100 80 L 220 80 Z'
                : 'M 160 20 L 100 80 L 220 80 Z',
            }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Hat brim */}
          <ellipse
            cx="160"
            cy="80"
            rx="70"
            ry="12"
            fill={isPossessed ? '#450000' : '#6366F1'}
            stroke={isPossessed ? '#8B0000' : '#4C1D95'}
            strokeWidth="2"
          />
          
          {/* Stars on hat */}
          <motion.g
            animate={{
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <path
              d="M 140 45 L 142 50 L 147 50 L 143 53 L 145 58 L 140 55 L 135 58 L 137 53 L 133 50 L 138 50 Z"
              fill={isPossessed ? '#FF0000' : '#FCD34D'}
              filter="url(#glow)"
            />
            <path
              d="M 175 55 L 176 58 L 179 58 L 177 60 L 178 63 L 175 61 L 172 63 L 173 60 L 171 58 L 174 58 Z"
              fill={isPossessed ? '#FF0000' : '#FCD34D'}
              filter="url(#glow)"
            />
          </motion.g>
          
          {/* Moon on hat */}
          <motion.g
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ transformOrigin: '160px 35px' }}
          >
            <circle
              cx="160"
              cy="35"
              r="8"
              fill={isPossessed ? '#8B0000' : '#FCD34D'}
              filter="url(#glow)"
            />
            <circle
              cx="163"
              cy="35"
              r="7"
              fill={isPossessed ? '#450000' : '#6366F1'}
            />
          </motion.g>
        </g>

        {/* Face circle with animation */}
        <motion.circle
          cx="160"
          cy="160"
          r="120"
          fill={`url(#${isPossessed ? 'faceGradPossessed' : 'faceGrad'})`}
          filter="url(#glow)"
          animate={{
            r: isSpeaking ? [120, 123, 120] : isHappy ? [120, 125, 120] : [120, 121, 120],
          }}
          transition={{ 
            duration: isSpeaking || isHappy ? 0.4 : 3, 
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Left Eye White */}
        <motion.ellipse
          cx="120"
          cy="130"
          rx="24"
          ry={blinkState ? 2 : 30}
          fill={isPossessed ? '#FFE6E6' : 'white'}
          animate={{
            ry: blinkState ? 2 : 30,
          }}
          transition={{ duration: 0.1 }}
        />

        {/* Right Eye White */}
        <motion.ellipse
          cx="200"
          cy="130"
          rx="24"
          ry={blinkState ? 2 : 30}
          fill={isPossessed ? '#FFE6E6' : 'white'}
          animate={{
            ry: blinkState ? 2 : 30,
          }}
          transition={{ duration: 0.1 }}
        />

        {/* Left Pupil */}
        {!blinkState && (
          <>
            <motion.circle
              cx={120 + eyePosition.x}
              cy={130 + eyePosition.y}
              r="14"
              fill={`url(#${isPossessed ? 'eyeGradPossessed' : 'eyeGrad'})`}
              filter={isPossessed ? 'url(#possessedGlow)' : undefined}
              animate={{
                r: isPossessed ? [14, 16, 14] : 14,
              }}
              transition={{ duration: 0.4, repeat: isPossessed ? Infinity : 0 }}
            />
            {/* Pupil highlight */}
            <circle 
              cx={115 + eyePosition.x} 
              cy={125 + eyePosition.y} 
              r="5" 
              fill="white" 
              opacity="0.8" 
            />
          </>
        )}

        {/* Right Pupil */}
        {!blinkState && (
          <>
            <motion.circle
              cx={200 + eyePosition.x}
              cy={130 + eyePosition.y}
              r="14"
              fill={`url(#${isPossessed ? 'eyeGradPossessed' : 'eyeGrad'})`}
              filter={isPossessed ? 'url(#possessedGlow)' : undefined}
              animate={{
                r: isPossessed ? [14, 16, 14] : 14,
              }}
              transition={{ duration: 0.4, repeat: isPossessed ? Infinity : 0 }}
            />
            {/* Pupil highlight */}
            <circle 
              cx={195 + eyePosition.x} 
              cy={125 + eyePosition.y} 
              r="5" 
              fill="white" 
              opacity="0.8" 
            />
          </>
        )}

        {/* Left Eyebrow */}
        <motion.path
          d="M 95 100 Q 120 95 145 100"
          stroke={isPossessed ? '#8B0000' : '#4C1D95'}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          animate={{
            d: isPossessed
              ? [
                  'M 95 95 Q 120 88 145 95',
                  'M 95 92 Q 120 85 145 92',
                  'M 95 95 Q 120 88 145 95',
                ]
              : 'M 95 100 Q 120 95 145 100',
          }}
          transition={{ duration: 0.5, repeat: isPossessed ? Infinity : 0 }}
        />

        {/* Right Eyebrow */}
        <motion.path
          d="M 175 100 Q 200 95 225 100"
          stroke={isPossessed ? '#8B0000' : '#4C1D95'}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          animate={{
            d: isPossessed
              ? [
                  'M 175 95 Q 200 88 225 95',
                  'M 175 92 Q 200 85 225 92',
                  'M 175 95 Q 200 88 225 95',
                ]
              : 'M 175 100 Q 200 95 225 100',
          }}
          transition={{ duration: 0.5, repeat: isPossessed ? Infinity : 0 }}
        />

        {/* Mouth with talking and happy animation */}
        <motion.path
          d={
            isHappy
              ? 'M 125 200 Q 160 220 195 200'
              : isSpeaking
              ? 'M 125 200 Q 160 225 195 200'
              : 'M 130 205 Q 160 210 190 205'
          }
          stroke={isPossessed ? '#8B0000' : '#4C1D95'}
          strokeWidth="4"
          strokeLinecap="round"
          fill={isSpeaking || isHappy ? (isPossessed ? '#000000' : '#2D1B4E') : 'none'}
          animate={{
            d: isHappy
              ? 'M 125 200 Q 160 220 195 200'
              : isSpeaking
              ? [
                  'M 125 200 Q 160 225 195 200',
                  'M 125 200 Q 160 235 195 200',
                  'M 125 200 Q 160 225 195 200',
                  'M 125 200 Q 160 230 195 200',
                ]
              : 'M 130 205 Q 160 210 190 205',
          }}
          transition={{ duration: 0.35, repeat: isSpeaking ? Infinity : 0 }}
        />

        {/* Tongue when speaking */}
        {isSpeaking && (
          <motion.ellipse
            cx="160"
            cy="218"
            rx="14"
            ry="9"
            fill={isPossessed ? '#8B0000' : '#EC4899'}
            animate={{
              ry: [9, 11, 9],
              cy: [218, 222, 218],
            }}
            transition={{ duration: 0.35, repeat: Infinity }}
          />
        )}

        {/* Possessed glowing eyes effect */}
        {isPossessed && !blinkState && (
          <>
            <motion.circle
              cx={120 + eyePosition.x}
              cy={130 + eyePosition.y}
              r="20"
              fill="rgba(255, 0, 0, 0.4)"
              filter="url(#possessedGlow)"
              animate={{
                r: [20, 26, 20],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: 0.4, repeat: Infinity }}
            />
            <motion.circle
              cx={200 + eyePosition.x}
              cy={130 + eyePosition.y}
              r="20"
              fill="rgba(255, 0, 0, 0.4)"
              filter="url(#possessedGlow)"
              animate={{
                r: [20, 26, 20],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: 0.4, repeat: Infinity }}
            />
          </>
        )}
      </motion.svg>

      {/* Sparkles when tapped */}
      <AnimatePresence>
        {isHappy && (
          <>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-300 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  x: Math.cos((i * Math.PI * 2) / 8) * 100,
                  y: Math.sin((i * Math.PI * 2) / 8) * 100,
                  opacity: [1, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Random sarcastic thought bubble */}
      <AnimatePresence>
        {randomQuip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 px-4 py-2 bg-gray-800/95 border-2 border-gray-600 rounded-2xl backdrop-blur-sm shadow-xl whitespace-nowrap"
          >
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-gray-800" />
            <p className="text-gray-300 text-sm italic">💭 {randomQuip}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive UI Panel */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md">
        {/* Status text with speech bubble */}
        <motion.div
          className={`relative mx-auto w-fit px-6 py-3 rounded-2xl ${
            isPossessed 
              ? 'bg-red-900/90 border-2 border-red-500' 
              : 'bg-purple-900/90 border-2 border-purple-500'
          } backdrop-blur-sm shadow-xl`}
          animate={{
            scale: isHappy ? [1, 1.05, 1] : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Speech bubble pointer */}
          <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent ${
            isPossessed ? 'border-b-red-900' : 'border-b-purple-900'
          }`} />
          
          <motion.p
            className={`text-center font-bold text-lg ${
              isPossessed ? 'text-red-200' : 'text-purple-200'
            }`}
            animate={{
              opacity: isPossessed ? [1, 0.7, 1] : 1,
            }}
            transition={{
              duration: 0.3,
              repeat: isPossessed ? Infinity : 0,
            }}
          >
            {isHappy && '✨ Oh great, now I have the giggles ✨'}
            {!isHappy && stage === 'idle' && '👆 Boop me if you dare... I bite'}
            {!isHappy && stage === 'detecting' && '🔍 Oh wow, paper. Revolutionary.'}
            {!isHappy && stage === 'reading' && '📖 The spirits are... surprisingly chatty today'}
            {!isHappy && stage === 'possessed' && '💀 Y̴̢̛O̷̧̍Ṵ̶̈Ṟ̷̈́ S̶̰̈́Ö̷̱U̶̳͝L̷̰̈́ I̶̳͝S̷̱̈́ M̶̰̈I̷̧̍N̶̰̈Ë̷̱́ (jk lol) 💀'}
            {!isHappy && stage === 'complete' && '✅ There. Happy now? Can I nap?'}
          </motion.p>
        </motion.div>
        
        {/* Tap counter and mood indicator */}
        <div className="flex justify-center gap-4 mt-3">
          {bounceCount > 0 && bounceCount <= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-2 bg-yellow-500/20 border border-yellow-500 rounded-full backdrop-blur-sm"
            >
              <p className="text-yellow-300 text-sm font-bold">
                💛 {bounceCount} {bounceCount === 1 ? 'boop' : 'boops'} (okay, that's enough)
              </p>
            </motion.div>
          )}
          
          {bounceCount > 3 && bounceCount <= 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full backdrop-blur-sm"
            >
              <p className="text-orange-300 text-sm font-bold">
                😑 {bounceCount} boops (seriously, stop)
              </p>
            </motion.div>
          )}
          
          {bounceCount > 5 && bounceCount <= 10 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-2 bg-pink-500/20 border border-pink-500 rounded-full backdrop-blur-sm"
            >
              <p className="text-pink-300 text-sm font-bold">
                🙄 {bounceCount} boops (we're NOT friends)
              </p>
            </motion.div>
          )}
          
          {bounceCount > 10 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-2 bg-red-500/20 border border-red-500 rounded-full backdrop-blur-sm"
            >
              <p className="text-red-300 text-sm font-bold">
                😤 {bounceCount} boops (I'm calling HR)
              </p>
            </motion.div>
          )}
          
          {/* Mood indicator */}
          {stage === 'reading' && !isPossessed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-2 bg-blue-500/20 border border-blue-500 rounded-full backdrop-blur-sm"
            >
              <p className="text-blue-300 text-sm font-bold">
                🔮 Ugh, the spirits won't shut up
              </p>
            </motion.div>
          )}
          
          {isPossessed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: [1, 1.1, 1],
              }}
              transition={{
                scale: { duration: 0.5, repeat: Infinity }
              }}
              className="px-4 py-2 bg-red-500/30 border border-red-500 rounded-full backdrop-blur-sm"
            >
              <p className="text-red-300 text-sm font-bold">
                ⚠️ POSSESSED (but like, ironically) ⚠️
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
