'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import OracleCharacter from '@/components/OracleCharacter';
import CameraView from '@/components/CameraView';
import HandwritingOverlay from '@/components/HandwritingOverlay';
import UserInputForm from '@/components/UserInputForm';
import RitualProgress from '@/components/RitualProgress';

type Stage = 'input' | 'detecting' | 'warmup' | 'recent_past' | 'twist' | 'complete';

export default function Home() {
  const [stage, setStage] = useState<Stage>('input');
  const [reading, setReading] = useState<any>(null);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const transitionSoundRef = useRef<HTMLAudioElement>(null);

  // Play transition sound when stage changes
  useEffect(() => {
    if (typeof window === 'undefined' || stage === 'input') return;
    
    try {
      // Create a subtle transition sound
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      
      const audioContext = new AudioContext();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = stage === 'twist' ? 200 : 400;
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
      // Silently fail if audio context not supported
      console.log('Audio context not available');
    }
  }, [stage]);

  const startReading = async (userInput: any) => {
    setStage('detecting');
    
    // Simulate page detection
    setTimeout(async () => {
      // Call Modal endpoint to generate reading
      try {
        const response = await fetch('/api/generate-reading', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userInput)
        });
        
        const data = await response.json();
        setReading(data);
        
        // Start stage 1: warmup
        playStage('warmup', data);
        
      } catch (error) {
        console.error('Error generating reading:', error);
        setStage('complete');
      }
    }, 2000);
  };

  const playStage = async (stageName: 'warmup' | 'recent_past' | 'twist', readingData: any) => {
    setStage(stageName);
    
    const text = stageName === 'warmup' ? readingData.warmup :
                 stageName === 'recent_past' ? readingData.recent_past :
                 readingData.twist;
    
    const isPossessed = stageName === 'twist';
    
    try {
      // Generate voice for this stage
      const voiceResponse = await fetch('/api/synthesize-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          is_possessed: isPossessed
        })
      });
      
      const audioBlob = await voiceResponse.blob();
      const url = URL.createObjectURL(audioBlob);
      
      // Play audio
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.onended = () => {
          // Move to next stage
          if (stageName === 'warmup') {
            setTimeout(() => playStage('recent_past', readingData), 1000);
          } else if (stageName === 'recent_past') {
            setTimeout(() => playStage('twist', readingData), 1000);
          } else {
            setTimeout(() => setStage('complete'), 2000);
          }
        };
        audioRef.current.play();
      }
      
    } catch (error) {
      console.error(`Error generating voice for ${stageName}:`, error);
      // Continue to next stage even if voice fails
      if (stageName === 'warmup') {
        setTimeout(() => playStage('recent_past', readingData), 3000);
      } else if (stageName === 'recent_past') {
        setTimeout(() => playStage('twist', readingData), 3000);
      } else {
        setTimeout(() => setStage('complete'), 3000);
      }
    }
  };

  const reset = () => {
    setStage('input');
    setReading(null);
    setCurrentStageIndex(0);
  };

  const getCurrentText = () => {
    if (!reading) return '';
    if (stage === 'warmup') return reading.warmup;
    if (stage === 'recent_past') return reading.warmup + ' ' + reading.recent_past;
    if (stage === 'twist' || stage === 'complete') {
      return reading.warmup + ' ' + reading.recent_past + ' ' + reading.twist;
    }
    return '';
  };

  const isPossessed = stage === 'twist' || stage === 'complete';

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 via-black to-black relative overflow-hidden">
      {/* Spooky background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-red-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Ritual Progress Ring */}
      {stage !== 'input' && <RitualProgress stage={stage} />}

      <div className="relative z-10 container mx-auto px-4 py-8 pt-32">
        <h1 className="text-6xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-red-500">
          The Possessed Oracle
        </h1>
        <p className="text-center text-gray-300 mb-8">
          {stage === 'input' ? 'Share your story... or don\'t. I get paid either way 🤷‍♂️' : 
           stage === 'detecting' ? 'The spirits are gathering... (they\'re always late)' :
           stage === 'warmup' ? 'Warming up my mystical vocal cords...' :
           stage === 'recent_past' ? 'Oh boy, here we go with the drama...' :
           stage === 'twist' ? 'PLOT TWIST! (bet you didn\'t see that coming)' :
           stage === 'complete' ? 'The spirits have spoken (finally, they talk SO much)' :
           'The oracle speaks... (reluctantly)'}
        </p>

        <div className="flex flex-col items-center gap-8">
          {/* User Input Form */}
          {stage === 'input' && (
            <UserInputForm onSubmit={startReading} />
          )}

          {/* Large Camera View with Talking Tom in the middle */}
          {(stage === 'detecting' || stage === 'warmup' || stage === 'recent_past' || stage === 'twist') && (
            <div className="relative w-full max-w-6xl h-[80vh]">
              <CameraView onPageDetected={() => {}} />
              
              {/* Talking Tom Oracle floating in top-right corner like a sassy companion */}
              <div className="absolute top-4 right-4 z-20">
                <OracleCharacter stage={stage === 'detecting' ? 'detecting' : 
                                        isPossessed ? 'possessed' : 'reading'} />
              </div>
              
              {/* AR Handwriting directly on paper - positioned below oracle */}
              {(stage === 'warmup' || stage === 'recent_past' || stage === 'twist') && reading && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none w-[85%] max-w-2xl">
                  <HandwritingOverlay 
                    text={getCurrentText()}
                    style={reading.handwriting_style}
                    isPossessed={isPossessed}
                  />
                </div>
              )}
            </div>
          )}

          {/* Oracle Character when not in camera mode */}
          {stage !== 'input' && stage !== 'detecting' && stage !== 'warmup' && stage !== 'recent_past' && stage !== 'twist' && (
            <OracleCharacter stage={stage === 'complete' ? 'complete' : 'reading'} />
          )}

          {/* Final Reading Display (after camera) */}
          {stage === 'complete' && reading && (
            <HandwritingOverlay 
              text={getCurrentText()}
              style={reading.handwriting_style}
              isPossessed={isPossessed}
            />
          )}

          {/* Seal and Share - End Screen */}
          {stage === 'complete' && reading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl space-y-6"
            >
              {/* Micro Actions Card */}
              <div className="bg-gradient-to-br from-purple-900/50 to-black/50 backdrop-blur-sm rounded-lg p-8 border-2 border-purple-500 shadow-2xl">
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="inline-block text-6xl mb-4"
                  >
                    🔮
                  </motion.div>
                  <h3 className="text-3xl font-bold text-purple-300 mb-2">The Ritual is Sealed</h3>
                  <p className="text-gray-400">The spirits have spoken (and boy, were they chatty)</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-xl font-bold text-purple-300 mb-4 flex items-center gap-2">
                    <span>✦</span> The Spirits Suggest (because apparently they're life coaches now):
                  </h4>
                  <ul className="space-y-3">
                    {reading.micro_actions?.map((action: string, i: number) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.2 }}
                        className="text-gray-300 flex items-start gap-3 bg-black/30 p-3 rounded-lg"
                      >
                        <span className="text-purple-400 text-xl">✦</span>
                        <span className="flex-1">{action}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Share Options */}
                <div className="border-t border-purple-500/30 pt-6">
                  <p className="text-sm text-gray-400 mb-4 text-center">Share your reading (or keep it secret, I don't judge):</p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => {
                        // Copy reading to clipboard
                        const fullReading = `${reading.warmup}\n\n${reading.recent_past}\n\n${reading.twist}`;
                        navigator.clipboard.writeText(fullReading);
                      }}
                      className="px-4 py-2 bg-purple-600/50 hover:bg-purple-600 text-white rounded-lg text-sm transition-all"
                    >
                      📋 Copy Text
                    </button>
                    <button
                      onClick={() => {
                        // Download as text file
                        const fullReading = `The Possessed Oracle Reading\n\n${reading.warmup}\n\n${reading.recent_past}\n\n${reading.twist}\n\nThe Spirits Suggest:\n${reading.micro_actions?.map((a: string) => `• ${a}`).join('\n')}\n\n${reading.disclaimer}`;
                        const blob = new Blob([fullReading], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'oracle-reading.txt';
                        a.click();
                      }}
                      className="px-4 py-2 bg-purple-600/50 hover:bg-purple-600 text-white rounded-lg text-sm transition-all"
                    >
                      💾 Download
                    </button>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-6 text-center italic">{reading.disclaimer}</p>
              </div>
            </motion.div>
          )}

          {/* Controls */}
          <div className="flex gap-4">
            {stage === 'complete' && (
              <button
                onClick={reset}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xl font-bold transition-all transform hover:scale-105"
              >
                🔮 Dare Again? (glutton for punishment, eh?)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} />
    </main>
  );
}
