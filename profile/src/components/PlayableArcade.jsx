import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trophy, Volume2, VolumeX, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

const GRID_SIZE = 18;
const CELL_SIZE = 16;
const INITIAL_SNAKE = [
  { x: 8, y: 9 },
  { x: 7, y: 9 },
  { x: 6, y: 9 },
];
const INITIAL_DIRECTION = { x: 1, y: 0 };

export default function PlayableArcade({ isComradeMode }) {
  const canvasRef = useRef(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 13, y: 9 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'gameover' | 'paused'

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('arcade_snake_highscore');
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  const spawnFood = (currentSnake) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const collision = currentSnake.some(
        segment => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!collision) break;
    }
    return newFood;
  };

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection({ x: 1, y: 0 });
    const newFood = spawnFood(INITIAL_SNAKE);
    setFood(newFood);
    setScore(0);
    setGameState('playing');
  };

  // Handle Keyboard Inputs
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        // Prevent window scrolling when playing
        if (gameState === 'playing') e.preventDefault();
      }

      if (e.key === ' ' && (gameState === 'playing' || gameState === 'paused')) {
        setGameState(prev => (prev === 'playing' ? 'paused' : 'playing'));
        return;
      }

      if (gameState !== 'playing') return;

      if ((e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') && direction.y === 0) {
        setDirection({ x: 0, y: -1 });
      } else if ((e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') && direction.y === 0) {
        setDirection({ x: 0, y: 1 });
      } else if ((e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') && direction.x === 0) {
        setDirection({ x: -1, y: 0 });
      } else if ((e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') && direction.x === 0) {
        setDirection({ x: 1, y: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameState]);

  // Main Game Loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameSpeed = Math.max(75, 130 - Math.floor(score / 5) * 6);
    const interval = setInterval(() => {
      setSnake(prevSnake => {
        const head = {
          x: prevSnake[0].x + direction.x,
          y: prevSnake[0].y + direction.y,
        };

        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameState('gameover');
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(seg => seg.x === head.x && seg.y === head.y)) {
          setGameState('gameover');
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Eat food
        if (head.x === food.x && head.y === food.y) {
          const nextScore = score + 1;
          setScore(nextScore);
          if (nextScore > highScore) {
            setHighScore(nextScore);
            localStorage.setItem('arcade_snake_highscore', nextScore.toString());
          }
          setFood(spawnFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, gameSpeed);

    return () => clearInterval(interval);
  }, [gameState, direction, food, score, highScore]);

  // Canvas Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = isComradeMode ? '#140505' : '#0e0e11';
    ctx.fillRect(0, 0, width, height);

    // Subtle grid lines
    ctx.strokeStyle = isComradeMode ? 'rgba(239, 68, 68, 0.05)' : 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += CELL_SIZE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += CELL_SIZE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw Food
    const foodColor = isComradeMode ? '#facc15' : '#818cf8';
    ctx.fillStyle = foodColor;
    ctx.beginPath();
    ctx.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    snake.forEach((segment, i) => {
      if (i === 0) {
        // Head
        ctx.fillStyle = isComradeMode ? '#ef4444' : '#ffffff';
      } else {
        // Body
        ctx.fillStyle = isComradeMode ? '#991b1b' : '#6366f1';
      }
      ctx.fillRect(
        segment.x * CELL_SIZE + 1,
        segment.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );
    });
  }, [snake, food, isComradeMode]);

  const handleDpad = (dir) => {
    if (gameState !== 'playing') {
      startGame();
      return;
    }
    if (dir === 'UP' && direction.y === 0) setDirection({ x: 0, y: -1 });
    if (dir === 'DOWN' && direction.y === 0) setDirection({ x: 0, y: 1 });
    if (dir === 'LEFT' && direction.x === 0) setDirection({ x: -1, y: 0 });
    if (dir === 'RIGHT' && direction.x === 0) setDirection({ x: 1, y: 0 });
  };

  return (
    <div className="flex flex-col items-center justify-between p-4 h-full bg-zinc-950/70 rounded-2xl border border-white/[0.06]">
      {/* Top Header stats */}
      <div className="w-full flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono font-bold text-zinc-200">
            {isComradeMode ? 'SOVIET_SNAKE v1.0' : 'ARCADE_SNAKE'}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1 text-zinc-400">
            <span>Score:</span>
            <span className="font-bold text-white">{score}</span>
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            <Trophy size={12} />
            <span>{highScore}</span>
          </div>
        </div>
      </div>

      {/* Game Canvas Box */}
      <div className="relative rounded-xl overflow-hidden border border-white/[0.08] bg-zinc-950 shadow-inner">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="block"
        />

        {/* Overlay for Idle / Game Over / Pause */}
        {gameState !== 'playing' && (
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
            {gameState === 'gameover' ? (
              <>
                <p className="text-red-400 font-mono text-sm font-bold mb-1">
                  {isComradeMode ? 'MISSION ABORTED' : 'GAME OVER'}
                </p>
                <p className="text-zinc-400 text-xs font-mono mb-3">Score: {score}</p>
                <button
                  onClick={startGame}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-950 font-mono text-xs font-bold hover:bg-white transition-all"
                >
                  <RotateCcw size={12} />
                  <span>Try Again</span>
                </button>
              </>
            ) : gameState === 'paused' ? (
              <>
                <p className="text-zinc-200 font-mono text-sm font-bold mb-2">PAUSED</p>
                <button
                  onClick={() => setGameState('playing')}
                  className="px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-950 font-mono text-xs font-bold"
                >
                  Resume
                </button>
              </>
            ) : (
              <>
                <p className="text-zinc-200 font-mono text-xs font-semibold mb-1">
                  Retro Snake Mini-Game
                </p>
                <p className="text-[10px] text-zinc-400 font-mono mb-3">
                  Controls: Arrow Keys or WASD
                </p>
                <button
                  onClick={startGame}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shadow-lg ${
                    isComradeMode
                      ? 'bg-yellow-500 hover:bg-yellow-400 text-zinc-950'
                      : 'bg-zinc-100 hover:bg-white text-zinc-950'
                  }`}
                >
                  <Play size={13} fill="currentColor" />
                  <span>Launch Arcade</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Bottom Mobile D-Pad */}
      <div className="mt-3 flex items-center justify-between w-full max-w-[288px]">
        <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
          Press Space to Pause
        </span>

        {/* Mobile touch buttons */}
        <div className="flex items-center gap-1.5 mx-auto sm:hidden">
          <button
            onClick={() => handleDpad('LEFT')}
            className="p-2 rounded bg-zinc-800/80 border border-white/[0.08] text-zinc-300 active:bg-zinc-700"
            aria-label="Left"
          >
            <ArrowLeft size={14} />
          </button>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => handleDpad('UP')}
              className="p-2 rounded bg-zinc-800/80 border border-white/[0.08] text-zinc-300 active:bg-zinc-700"
              aria-label="Up"
            >
              <ArrowUp size={14} />
            </button>
            <button
              onClick={() => handleDpad('DOWN')}
              className="p-2 rounded bg-zinc-800/80 border border-white/[0.08] text-zinc-300 active:bg-zinc-700"
              aria-label="Down"
            >
              <ArrowDown size={14} />
            </button>
          </div>
          <button
            onClick={() => handleDpad('RIGHT')}
            className="p-2 rounded bg-zinc-800/80 border border-white/[0.08] text-zinc-300 active:bg-zinc-700"
            aria-label="Right"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
