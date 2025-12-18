import React, { useState, useEffect, useRef } from 'react';
import { ChefHat, X, RefreshCw, Trophy, Zap, AlertTriangle } from 'lucide-react';

interface GameProps {
  onFinish: (score: number) => void;
  onClose: () => void;
}

export const Game: React.FC<GameProps> = ({ onFinish, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [targetPosition, setTargetPosition] = useState(50);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [feedback, setFeedback] = useState('');
  const [level, setLevel] = useState(1);
  const [gameOverReason, setGameOverReason] = useState<'TIME' | 'MISS'>('TIME');
  
  // Initialize with 0 as requestAnimationFrame returns non-zero positive integer
  const requestRef = useRef<number>(0);

  // Game Logic Configuration
  const getGameConfig = () => {
    if (level === 1) return { mode: 'CHOP', action: 'CHOP!', color: 'bg-green-500', speed: 1.2, size: 25 };
    if (level === 2) return { mode: 'SLICE', action: 'SLICE!', color: 'bg-blue-500', speed: 1.8, size: 20 };
    return { mode: 'BOIL', action: 'BOIL!', color: 'bg-red-500', speed: 2.5, size: 15 };
  };

  const config = getGameConfig();

  useEffect(() => {
    // Level up logic every 5 successful hits (approx 50 points)
    // 10 pts per hit.
    const newLevel = Math.floor(score / 50) + 1;
    if (newLevel !== level && newLevel <= 3) {
      setLevel(newLevel);
      setFeedback('LEVEL UP! ⚡');
    }
  }, [score, level]);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setLevel(1);
    setTimeLeft(30);
    setCursorPosition(0);
    setFeedback('');
    setGameOverReason('TIME');
  };

  const handleAction = () => {
    if (!isPlaying) return;

    const threshold = config.size / 2;
    const hit = Math.abs(cursorPosition - targetPosition) < threshold;
    
    if (hit) {
      const points = 10;
      setScore(prev => prev + points);
      setFeedback('PERFECT! 🔥');
      // Move target randomly
      setTargetPosition(Math.random() * (100 - config.size) + (config.size/2)); 
    } else {
      // MISS = GAME OVER
      endGame('MISS');
    }

    // Clear feedback quickly
    setTimeout(() => { if(isPlaying) setFeedback(''); }, 500);
  };

  const endGame = (reason: 'TIME' | 'MISS') => {
    setIsPlaying(false);
    setGameOverReason(reason);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    // Delay finish callback slightly so user sees the game over screen
    // onFinish handled by parent later or simply show result screen here
  };

  // Game Loop
  const animate = () => {
    if (!isPlaying) return;

    setCursorPosition(prev => {
      let next = prev + (config.speed * direction);
      if (next > 100) {
        setDirection(-1);
        next = 100;
      } else if (next < 0) {
        setDirection(1);
        next = 0;
      }
      return next;
    });

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, [isPlaying, direction, level]);

  // Timer
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && isPlaying) {
      endGame('TIME');
    }
  }, [isPlaying, timeLeft]);

  return (
    <div className="fixed inset-0 z-50 bg-gray-900/95 flex flex-col items-center justify-center text-white p-4">
      <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
        <X size={24} />
      </button>

      {!isPlaying && score === 0 && (
        <div className="text-center max-w-md">
          <ChefHat size={80} className="mx-auto mb-6 text-orange-500" />
          <h2 className="text-3xl font-bold mb-2">Kitchen Challenge</h2>
          <p className="text-gray-300 mb-6">
            Complete tasks perfectly. If you miss, <span className="text-red-400 font-bold">GAME OVER</span>!
          </p>
          
          <div className="grid grid-cols-3 gap-2 mb-8 text-sm">
             <div className="bg-green-900/40 border border-green-500/30 p-2 rounded-lg">
                <div className="font-bold text-green-400">CHOP</div>
                <div className="text-xs text-gray-400">Level 1</div>
             </div>
             <div className="bg-blue-900/40 border border-blue-500/30 p-2 rounded-lg">
                <div className="font-bold text-blue-400">SLICE</div>
                <div className="text-xs text-gray-400">Level 2</div>
             </div>
             <div className="bg-red-900/40 border border-red-500/30 p-2 rounded-lg">
                <div className="font-bold text-red-400">BOIL</div>
                <div className="text-xs text-gray-400">Level 3</div>
             </div>
          </div>

          <button
            onClick={startGame}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-xl shadow-lg shadow-orange-500/30 transition transform hover:scale-105"
          >
            Start Cooking
          </button>
        </div>
      )}

      {isPlaying && (
        <div className="w-full max-w-md">
          <div className="flex justify-between items-end mb-8">
            <div className="text-left">
               <span className="text-sm text-gray-400 block">Score</span>
               <span className="text-3xl font-bold font-mono">{score}</span>
            </div>
            <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1 text-white font-bold bg-white/10 px-4 py-1 rounded-full mb-1">
                    <Zap size={14} fill="currentColor" className="text-yellow-400" /> 
                    {config.mode}
                 </div>
            </div>
            <div className="text-right">
               <span className="text-sm text-gray-400 block">Time</span>
               <span className={`text-3xl font-bold font-mono ${timeLeft < 10 ? 'text-red-500 animate-pulse' : ''}`}>{timeLeft}s</span>
            </div>
          </div>

          <div className="h-16 bg-gray-700 rounded-full relative overflow-hidden mb-12 border-4 border-gray-600 shadow-inner">
            {/* Target Zone */}
            <div 
              className={`absolute top-0 bottom-0 ${config.color} border-x-2 border-white/50 transition-all duration-300 ease-out`}
              style={{ 
                  left: `${targetPosition - (config.size/2)}%`, 
                  width: `${config.size}%` 
              }}
            >
                <div className="w-full h-full bg-white/30 animate-pulse"></div>
            </div>
            
            {/* Cursor */}
            <div 
              className="absolute top-0 bottom-0 w-3 bg-white shadow-[0_0_20px_rgba(255,255,255,1)] z-10 rounded-full"
              style={{ left: `${cursorPosition}%` }}
            ></div>
          </div>

          <div className="h-8 text-center font-bold text-2xl text-yellow-400 mb-8 min-h-[2rem]">
            {feedback}
          </div>

          {/* Action Button */}
          <button
            onMouseDown={handleAction}
            onTouchStart={(e) => { e.preventDefault(); handleAction(); }}
            className={`w-full h-48 rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.3)] flex items-center justify-center active:translate-y-2 active:shadow-none transition-all duration-75 ${
              level === 1 ? 'bg-green-600 hover:bg-green-500' :
              level === 2 ? 'bg-blue-600 hover:bg-blue-500' :
              'bg-red-600 hover:bg-red-500'
            }`}
          >
            <span className="text-4xl font-black uppercase tracking-widest drop-shadow-md text-white">
              {config.action}
            </span>
          </button>
        </div>
      )}

      {!isPlaying && (score > 0 || gameOverReason === 'MISS') && (
        <div className="text-center bg-white text-gray-900 p-8 rounded-2xl max-w-sm w-full animate-in zoom-in">
          {gameOverReason === 'MISS' ? (
             <AlertTriangle size={60} className="mx-auto mb-4 text-red-500" />
          ) : (
             <Trophy size={60} className="mx-auto mb-4 text-yellow-500" />
          )}
          
          <h2 className="text-2xl font-bold mb-2">
            {gameOverReason === 'MISS' ? 'Game Over!' : "Time's Up!"}
          </h2>
          <p className="text-gray-500 mb-6">
            {gameOverReason === 'MISS' ? 'You missed the target!' : 'Great cooking!'}
            <br/>
            Score: <span className="font-bold text-gray-900">{score}</span>
          </p>
          
          <div className="flex gap-4">
             <button
              onClick={() => onFinish(score)}
              className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 rounded-xl hover:bg-gray-300 transition"
            >
              Done
            </button>
            <button
              onClick={startGame}
              className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition"
            >
              <RefreshCw size={18} /> Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
};