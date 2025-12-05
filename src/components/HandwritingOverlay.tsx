'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HandwritingOverlayProps {
  text: string;
  style: 'cursive' | 'scratchy';
  isPossessed: boolean;
}

export default function HandwritingOverlay({ text, style, isPossessed }: HandwritingOverlayProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [overwriteEffect, setOverwriteEffect] = useState(false);
  const previousTextRef = useRef('');

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, isPossessed ? 50 : 80); // Faster when possessed

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, isPossessed]);

  // Reset when text changes, with overwrite effect for possessed state
  useEffect(() => {
    if (text !== previousTextRef.current) {
      if (isPossessed && previousTextRef.current) {
        // Trigger overwrite effect
        setOverwriteEffect(true);
        setTimeout(() => {
          setDisplayedText('');
          setCurrentIndex(0);
          setOverwriteEffect(false);
        }, 800);
      } else {
        setDisplayedText('');
        setCurrentIndex(0);
      }
      previousTextRef.current = text;
    }
  }, [text, isPossessed]);

  const fontClass = style === 'cursive' 
    ? 'font-serif italic' 
    : 'font-mono';

  // Check if we're in AR mode (being overlaid on camera)
  const isARMode = typeof window !== 'undefined' && window.location.pathname === '/';
  
  return (
    <motion.div
      className={`w-full h-full ${
        isARMode 
          ? 'bg-transparent' // Transparent for AR overlay
          : `max-w-2xl bg-amber-50 rounded-lg shadow-2xl ${
              isPossessed ? 'border-4 border-red-500' : 'border-4 border-purple-300'
            }`
      } p-8 relative`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        rotate: isPossessed ? [0, -1, 1, -1, 0] : 0,
      }}
      transition={{
        duration: isPossessed ? 0.2 : 0.5,
        repeat: isPossessed ? Infinity : 0,
      }}
    >
      {/* Paper texture (only in non-AR mode) */}
      {!isARMode && (
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJncmF5IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')] pointer-events-none" />
      )}

      {/* Handwritten text with overwrite effect */}
      <div className="relative">
        {/* Overwrite effect - show previous text being crossed out */}
        <AnimatePresence>
          {overwriteEffect && previousTextRef.current && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className={`${fontClass} text-2xl leading-relaxed text-gray-800 relative`}>
                {previousTextRef.current}
                {/* Strikethrough effect */}
                <motion.span
                  className="absolute inset-0 border-t-4 border-red-900"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.6 }}
                  style={{ top: '50%' }}
                />
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Current text */}
        <motion.p
          className={`${fontClass} ${
            isARMode ? 'text-4xl' : 'text-2xl'
          } leading-relaxed ${
            isPossessed 
              ? 'text-red-900' 
              : 'text-gray-900'
          } relative z-10 font-bold`}
          style={{
            textShadow: isPossessed 
              ? '0 0 15px rgba(139, 0, 0, 0.8), 0 0 30px rgba(139, 0, 0, 0.5), 2px 2px 4px rgba(0, 0, 0, 0.8)'
              : '2px 2px 4px rgba(0, 0, 0, 0.6), 0 0 10px rgba(0, 0, 0, 0.3)',
            WebkitTextStroke: isARMode ? '1px rgba(0, 0, 0, 0.3)' : 'none',
          }}
          initial={{ opacity: overwriteEffect ? 0 : 1 }}
          animate={{
            opacity: 1,
            filter: isPossessed ? ['blur(0px)', 'blur(2px)', 'blur(0px)'] : 'blur(0px)',
          }}
          transition={{
            opacity: { delay: overwriteEffect ? 0.8 : 0 },
            filter: {
              duration: 0.3,
              repeat: isPossessed ? Infinity : 0,
            }
          }}
        >
          {displayedText}
          
          {/* Magical ink pen cursor */}
          <span className="relative inline-block ml-1">
            {/* Pen nib */}
            <motion.span
              className={`inline-block w-1 h-8 ${
                isPossessed ? 'bg-red-900' : 'bg-purple-900'
              } relative`}
              animate={{ 
                opacity: [1, 0.3, 1],
                scaleY: [1, 0.8, 1],
              }}
              transition={{ duration: 0.6, repeat: Infinity }}
            >
              {/* Ink drip effect */}
              <motion.span
                className={`absolute -bottom-2 left-0 w-1 h-2 ${
                  isPossessed ? 'bg-red-900' : 'bg-purple-900'
                } rounded-full`}
                animate={{
                  scaleY: [0, 1, 0],
                  y: [0, 4, 8],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.span>
            
            {/* Sparkles around pen */}
            {!isPossessed && (
              <>
                <motion.span
                  className="absolute -top-2 -left-2 text-yellow-400 text-xs"
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  ✨
                </motion.span>
                <motion.span
                  className="absolute -top-1 left-2 text-purple-400 text-xs"
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                >
                  ✨
                </motion.span>
              </>
            )}
            
            {/* Dark energy for possessed mode */}
            {isPossessed && (
              <motion.span
                className="absolute -top-3 -left-3 text-red-500 text-lg"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.2, 0.8],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                💀
              </motion.span>
            )}
          </span>
        </motion.p>
      </div>

      {/* Magical particles as text appears */}
      {currentIndex > 0 && currentIndex < text.length && (
        <>
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`particle-${currentIndex}-${i}`}
              className={`absolute w-2 h-2 rounded-full ${
                isPossessed ? 'bg-red-500' : 'bg-purple-400'
              }`}
              style={{
                left: `${20 + (currentIndex % 80)}%`,
                top: `${30 + Math.floor(currentIndex / 80) * 10}%`,
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{
                scale: [0, 1, 0],
                opacity: [1, 0.5, 0],
                x: (i - 1) * 20,
                y: -30 - i * 10,
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          ))}
        </>
      )}

      {/* Ink splatters when possessed */}
      {isPossessed && (
        <>
          <motion.div
            className="absolute top-4 right-8 w-8 h-8 bg-red-900 rounded-full opacity-60 blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.5 }}
          />
          <motion.div
            className="absolute bottom-8 left-12 w-6 h-6 bg-red-900 rounded-full opacity-40 blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1] }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          <motion.div
            className="absolute top-1/2 right-16 w-4 h-4 bg-red-900 rounded-full opacity-50 blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.3, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          />
        </>
      )}

      {/* Glitch effect overlay */}
      {isPossessed && (
        <motion.div
          className="absolute inset-0 bg-red-500 mix-blend-multiply pointer-events-none rounded-lg"
          animate={{
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
          }}
        />
      )}
    </motion.div>
  );
}
