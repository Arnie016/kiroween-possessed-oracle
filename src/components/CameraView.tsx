'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraViewProps {
  onPageDetected: () => void;
}

export default function CameraView({ onPageDetected }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCamera, setHasCamera] = useState(true);
  const [pageLocked, setPageLocked] = useState(false);
  const [paperDetected, setPaperDetected] = useState(false);
  const [paperCorners, setPaperCorners] = useState<{x: number, y: number}[]>([]);
  const [userAction, setUserAction] = useState<string>('');
  const [motionDetected, setMotionDetected] = useState(false);
  const [visionAction, setVisionAction] = useState<string>('');
  const [visionMessage, setVisionMessage] = useState<string>('');
  const [isDark, setIsDark] = useState(false);
  const [hasFace, setHasFace] = useState(false);
  const previousFrameRef = useRef<ImageData | null>(null);
  const lastVisionCheckRef = useRef<number>(0);

  // Paper detection using simple edge detection
  useEffect(() => {
    if (!videoRef.current || !canvasRef.current || pageLocked) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let detectionCount = 0;

    const detectPaper = () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Simple brightness detection for white paper
        let brightPixels = 0;
        const threshold = 200; // Brightness threshold for white paper
        const sampleRate = 10; // Check every 10th pixel for performance

        for (let i = 0; i < data.length; i += 4 * sampleRate) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const brightness = (r + g + b) / 3;

          if (brightness > threshold) {
            brightPixels++;
          }
        }

        const totalSampled = data.length / (4 * sampleRate);
        const brightRatio = brightPixels / totalSampled;

        // Detect motion (user moving, gesturing)
        if (previousFrameRef.current) {
          const prevData = previousFrameRef.current.data;
          let motionPixels = 0;
          const motionThreshold = 30;
          
          for (let i = 0; i < data.length; i += 4 * sampleRate) {
            const rDiff = Math.abs(data[i] - prevData[i]);
            const gDiff = Math.abs(data[i + 1] - prevData[i + 1]);
            const bDiff = Math.abs(data[i + 2] - prevData[i + 2]);
            const avgDiff = (rDiff + gDiff + bDiff) / 3;
            
            if (avgDiff > motionThreshold) {
              motionPixels++;
            }
          }
          
          const motionRatio = motionPixels / totalSampled;
          setMotionDetected(motionRatio > 0.1);
          
          // Detect user actions based on motion patterns
          if (motionRatio > 0.3) {
            setUserAction('waving');
          } else if (motionRatio > 0.15) {
            setUserAction('moving');
          } else {
            setUserAction('still');
          }
        }
        
        previousFrameRef.current = imageData;

        // Send frame to vision API every 3 seconds
        const now = Date.now();
        if (now - lastVisionCheckRef.current > 3000) {
          lastVisionCheckRef.current = now;
          analyzeFrameWithVision(canvas);
        }

        // If more than 30% of pixels are bright (white paper detected)
        if (brightRatio > 0.3) {
          detectionCount++;
          setPaperDetected(true);

          // Lock after 3 consecutive detections
          if (detectionCount >= 3) {
            setPageLocked(true);
            playSuccessChime();
            // Generate corner positions for visual effect
            setPaperCorners([
              { x: canvas.width * 0.15, y: canvas.height * 0.15 },
              { x: canvas.width * 0.85, y: canvas.height * 0.15 },
              { x: canvas.width * 0.85, y: canvas.height * 0.85 },
              { x: canvas.width * 0.15, y: canvas.height * 0.85 },
            ]);
            return;
          }
        } else {
          detectionCount = Math.max(0, detectionCount - 1);
          setPaperDetected(false);
        }
      }

      animationId = requestAnimationFrame(detectPaper);
    };

    const analyzeFrameWithVision = async (canvas: HTMLCanvasElement) => {
      try {
        // Convert canvas to base64
        const imageData = canvas.toDataURL('image/jpeg', 0.5).split(',')[1];
        
        // Call vision API
        const response = await fetch('/api/analyze-frame', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: imageData })
        });
        
        const data = await response.json();
        if (data.detected) {
          setVisionAction(data.action);
          setVisionMessage(data.message || '');
          setIsDark(data.is_dark || false);
          setHasFace(data.has_face || false);
        }
      } catch (error) {
        console.error('Vision analysis error:', error);
      }
    };

    const playSuccessChime = () => {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
      } catch (e) {
        // Ignore audio errors
      }
    };

    // Start detection after video is ready
    const startDetection = () => {
      if (video.readyState >= video.HAVE_CURRENT_DATA) {
        detectPaper();
      } else {
        setTimeout(startDetection, 100);
      }
    };

    startDetection();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [pageLocked]);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Camera access denied:', error);
        setHasCamera(false);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-500">
      {/* Hidden canvas for paper detection */}
      <canvas ref={canvasRef} className="hidden" />
      
      {hasCamera ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          
          {/* Scanning overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <AnimatePresence>
              {!pageLocked ? (
                <>
                  {/* Paper detection frame */}
                  <motion.div 
                    className={`absolute inset-0 border-2 border-dashed ${
                      paperDetected ? 'border-green-400' : 'border-purple-400'
                    }`}
                    animate={{ 
                      opacity: paperDetected ? [0.7, 1, 0.7] : [0.5, 1, 0.5],
                      scale: paperDetected ? [1, 1.02, 1] : 1,
                    }}
                    transition={{ duration: paperDetected ? 0.5 : 1.5, repeat: Infinity }}
                  />
                  
                  {/* Scanning line */}
                  <motion.div 
                    className={`absolute left-0 right-0 h-0.5 ${
                      paperDetected ? 'bg-green-400' : 'bg-purple-400'
                    }`}
                    animate={{ 
                      top: ['0%', '100%'],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                  
                  {/* Paper detected indicator */}
                  {paperDetected && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500/90 px-4 py-2 rounded-full"
                    >
                      <p className="text-white font-bold text-sm">📄 Paper Detected</p>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0"
                >
                  {/* Corner brackets - page lock effect */}
                  <motion.div
                    initial={{ width: 0, height: 0 }}
                    animate={{ width: 60, height: 60 }}
                    transition={{ duration: 0.3, type: 'spring' }}
                    className="absolute top-4 left-4 border-t-4 border-l-4 border-green-400"
                  />
                  <motion.div
                    initial={{ width: 0, height: 0 }}
                    animate={{ width: 60, height: 60 }}
                    transition={{ duration: 0.3, type: 'spring', delay: 0.1 }}
                    className="absolute top-4 right-4 border-t-4 border-r-4 border-green-400"
                  />
                  <motion.div
                    initial={{ width: 0, height: 0 }}
                    animate={{ width: 60, height: 60 }}
                    transition={{ duration: 0.3, type: 'spring', delay: 0.2 }}
                    className="absolute bottom-4 left-4 border-b-4 border-l-4 border-green-400"
                  />
                  <motion.div
                    initial={{ width: 0, height: 0 }}
                    animate={{ width: 60, height: 60 }}
                    transition={{ duration: 0.3, type: 'spring', delay: 0.3 }}
                    className="absolute bottom-4 right-4 border-b-4 border-r-4 border-green-400"
                  />
                  
                  {/* Success message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-black/80 px-6 py-3 rounded-lg border-2 border-green-400">
                      <p className="text-green-400 font-bold">✓ The ink recognizes you</p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Darkness overlay effect */}
          {isDark && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-black pointer-events-none"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.p
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-purple-400 text-4xl font-bold"
                >
                  🌑 The darkness calls...
                </motion.p>
              </div>
            </motion.div>
          )}

          {/* Face detection glow */}
          {hasFace && !isDark && (
            <motion.div
              className="absolute inset-0 border-4 border-green-400 rounded-lg pointer-events-none"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.02, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}

          {/* Vision AI action indicator */}
          {!pageLocked && visionMessage && (
            <motion.div
              key={visionMessage}
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`absolute top-4 left-4 px-4 py-2 rounded-full backdrop-blur-sm border-2 ${
                isDark 
                  ? 'bg-gradient-to-r from-black to-purple-900 border-purple-500'
                  : hasFace
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-white/30'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 border-white/30'
              }`}
            >
              <p className="text-white text-sm font-bold">
                {visionMessage}
              </p>
            </motion.div>
          )}

          <motion.p 
            className="absolute bottom-4 left-0 right-0 text-center text-white text-sm bg-black/50 py-2"
            animate={{
              opacity: paperDetected && !pageLocked ? [1, 0.7, 1] : 1,
            }}
            transition={{ duration: 0.5, repeat: paperDetected && !pageLocked ? Infinity : 0 }}
          >
            {pageLocked 
              ? '✓ Paper locked - The spirits will write upon it...' 
              : paperDetected
              ? '📄 Hold steady... Locking paper...'
              : '📄 Point camera at a blank white paper'}
          </motion.p>
        </>
      ) : (
        <div className="flex items-center justify-center h-full text-white text-center p-4">
          <div>
            <p className="mb-2">📷 Camera not available</p>
            <p className="text-sm text-gray-400">Click "Begin Reading" to continue anyway</p>
          </div>
        </div>
      )}
    </div>
  );
}
