import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Volume2, VolumeX, Sparkles, Trophy, Zap, Shield, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PlayableDemoCanvasProps {
  demoType: 'shooter' | 'drift' | 'pixel' | 'cozy' | 'puzzle';
  gameTitle: string;
  onFinishScore?: (score: number) => void;
}

export const PlayableDemoCanvas: React.FC<PlayableDemoCanvasProps> = ({
  demoType,
  gameTitle,
  onFinishScore
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    return Number(localStorage.getItem(`hs_${demoType}`) || 0);
  });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [message, setMessage] = useState<string>('按下按键或使用鼠标操作开始试玩！');

  // Game state refs
  const stateRef = useRef({
    score: 0,
    playerX: 200,
    playerY: 250,
    playerAngle: 0,
    speed: 0,
    health: 100,
    bullets: [] as any[],
    enemies: [] as any[],
    particles: [] as any[],
    items: [] as any[],
    puzzleNodes: [
      { id: 1, x: 100, y: 150, angle: 0, target: 90 },
      { id: 2, x: 220, y: 150, angle: 0, target: 180 },
      { id: 3, x: 340, y: 150, angle: 0, target: 270 }
    ],
    keys: {} as { [key: string]: boolean },
    lastTime: 0
  });

  const triggerVictoryConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleStartGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    stateRef.current.score = 0;
    stateRef.current.health = 100;
    stateRef.current.bullets = [];
    stateRef.current.enemies = [];
    stateRef.current.particles = [];
    stateRef.current.items = [];
    stateRef.current.playerX = 200;
    stateRef.current.playerY = 220;

    if (demoType === 'shooter') {
      setMessage('操作提示: WASD / 键盘方向键移动，自动发射电核离子弹！');
    } else if (demoType === 'drift') {
      setMessage('操作提示: ←/→ 方向键控制甩尾，收集金色能量瓶激活硝基喷射！');
    } else if (demoType === 'pixel') {
      setMessage('操作提示: 移动鼠标控制勇者，点击/空格挥剑斩击史莱姆！');
    } else if (demoType === 'cozy') {
      setMessage('操作提示: 点击浮空云田播种与收获星晶，收集云朵萌宠物！');
    } else if (demoType === 'puzzle') {
      setMessage('操作提示: 点击折射镜节点旋转 90 度，引导光束穿透能量核心！');
    }
  };

  // Puzzle click handler
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isPlaying) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    if (demoType === 'puzzle') {
      const nodes = stateRef.current.puzzleNodes;
      let solvedCount = 0;
      nodes.forEach((node) => {
        const dist = Math.hypot(clickX - node.x, clickY - node.y);
        if (dist < 35) {
          node.angle = (node.angle + 90) % 360;
        }
        if (node.angle === node.target) solvedCount++;
      });

      const newScore = solvedCount * 500;
      stateRef.current.score = newScore;
      setScore(newScore);

      if (solvedCount === nodes.length) {
        triggerVictoryConfetti();
        setMessage('🎉 恭喜！光路正确连通，能量核心全面重启！');
        setGameOver(true);
        setIsPlaying(false);
        if (newScore > highScore) {
          setHighScore(newScore);
          localStorage.setItem(`hs_${demoType}`, newScore.toString());
        }
        if (onFinishScore) onFinishScore(newScore);
      }
    } else if (demoType === 'cozy') {
      // Create cozy particle
      const newScore = stateRef.current.score + 50;
      stateRef.current.score = newScore;
      setScore(newScore);
      stateRef.current.particles.push({
        x: clickX,
        y: clickY,
        vy: -2,
        alpha: 1,
        text: '✨ +50 星晶'
      });
      if (newScore >= 1000) {
        triggerVictoryConfetti();
        setMessage('🌟 浮空岛繁荣度达到 1000 点！成为资深岛主！');
        setGameOver(true);
        setIsPlaying(false);
        if (newScore > highScore) {
          setHighScore(newScore);
          localStorage.setItem(`hs_${demoType}`, newScore.toString());
        }
      }
    } else if (demoType === 'pixel') {
      // Attack nearest enemy
      stateRef.current.bullets.push({
        x: stateRef.current.playerX,
        y: stateRef.current.playerY,
        targetX: clickX,
        targetY: clickY,
        life: 20
      });
    }
  };

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      stateRef.current.keys[e.key] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      stateRef.current.keys[e.key] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Main canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = (timestamp: number) => {
      const state = stateRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background styling
      if (demoType === 'shooter') {
        // Cyber deep space grid
        ctx.fillStyle = '#0a0a16';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Grid lines
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
        ctx.lineWidth = 1;
        const offset = (timestamp / 20) % 20;
        for (let x = 0; x < canvas.width; x += 20) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = offset; y < canvas.height; y += 20) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      } else if (demoType === 'drift') {
        // Cyber neon highway
        ctx.fillStyle = '#090514';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Road
        ctx.fillStyle = '#17112d';
        ctx.beginPath();
        ctx.moveTo(80, 0);
        ctx.lineTo(320, 0);
        ctx.lineTo(380, canvas.height);
        ctx.lineTo(20, canvas.height);
        ctx.fill();

        // Neon road borders
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(80, 0);
        ctx.lineTo(20, canvas.height);
        ctx.moveTo(320, 0);
        ctx.lineTo(380, canvas.height);
        ctx.stroke();
      } else if (demoType === 'pixel') {
        // Retro dungeon stone floor
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = '#292524';
        ctx.lineWidth = 2;
        for (let x = 0; x < canvas.width; x += 32) {
          for (let y = 0; y < canvas.height; y += 32) {
            ctx.strokeRect(x, y, 32, 32);
          }
        }
      } else if (demoType === 'cozy') {
        // Pastel sky island
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, '#fce7f3');
        grad.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Island shape
        ctx.fillStyle = '#86efac';
        ctx.beginPath();
        ctx.ellipse(200, 200, 160, 90, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 4;
        ctx.stroke();
      } else if (demoType === 'puzzle') {
        // Sci-Fi Circuitboard
        ctx.fillStyle = '#022c22';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Circuit lines
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, 150);
        ctx.lineTo(100, 150);
        ctx.lineTo(220, 150);
        ctx.lineTo(340, 150);
        ctx.lineTo(380, 150);
        ctx.stroke();
      }

      // If playing, update game logic
      if (isPlaying && !gameOver) {
        // Handle input for shooter
        if (demoType === 'shooter') {
          if (state.keys['a'] || state.keys['ArrowLeft']) state.playerX = Math.max(20, state.playerX - 4);
          if (state.keys['d'] || state.keys['ArrowRight']) state.playerX = Math.min(canvas.width - 20, state.playerX + 4);
          if (state.keys['w'] || state.keys['ArrowUp']) state.playerY = Math.max(20, state.playerY - 4);
          if (state.keys['s'] || state.keys['ArrowDown']) state.playerY = Math.min(canvas.height - 20, state.playerY + 4);

          // Auto-shoot bullets
          if (timestamp - state.lastTime > 200) {
            state.bullets.push({ x: state.playerX, y: state.playerY - 10, vy: -7 });
            state.lastTime = timestamp;
          }

          // Spawn enemies
          if (Math.random() < 0.04) {
            state.enemies.push({
              x: Math.random() * (canvas.width - 40) + 20,
              y: -20,
              vy: Math.random() * 2 + 1.5,
              hp: 2
            });
          }

          // Draw player ship
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(state.playerX, state.playerY - 15);
          ctx.lineTo(state.playerX - 12, state.playerY + 12);
          ctx.lineTo(state.playerX, state.playerY + 6);
          ctx.lineTo(state.playerX + 12, state.playerY + 12);
          ctx.closePath();
          ctx.fill();

          // Thruster flame
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.moveTo(state.playerX - 5, state.playerY + 10);
          ctx.lineTo(state.playerX, state.playerY + 20 + Math.random() * 6);
          ctx.lineTo(state.playerX + 5, state.playerY + 10);
          ctx.fill();

          // Update & Draw Bullets
          ctx.fillStyle = '#38bdf8';
          state.bullets.forEach((b, idx) => {
            b.y += b.vy;
            ctx.fillRect(b.x - 2, b.y - 6, 4, 10);
            if (b.y < -10) state.bullets.splice(idx, 1);
          });

          // Update & Draw Enemies
          state.enemies.forEach((e, eIdx) => {
            e.y += e.vy;
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(e.x, e.y, 10, 0, Math.PI * 2);
            ctx.fill();

            // Check bullet hits
            state.bullets.forEach((b, bIdx) => {
              if (Math.hypot(b.x - e.x, b.y - e.y) < 14) {
                e.hp--;
                state.bullets.splice(bIdx, 1);
                if (e.hp <= 0) {
                  state.score += 100;
                  setScore(state.score);
                  // Explosion particle
                  for (let i = 0; i < 6; i++) {
                    state.particles.push({
                      x: e.x,
                      y: e.y,
                      vx: (Math.random() - 0.5) * 4,
                      vy: (Math.random() - 0.5) * 4,
                      life: 15,
                      color: '#f97316'
                    });
                  }
                }
              }
            });

            // Player collision
            if (Math.hypot(state.playerX - e.x, state.playerY - e.y) < 18) {
              state.health -= 20;
              state.enemies.splice(eIdx, 1);
              if (state.health <= 0) {
                setGameOver(true);
                setIsPlaying(false);
                setMessage(`游戏结束！最终得分: ${state.score}`);
                if (state.score > highScore) {
                  setHighScore(state.score);
                  localStorage.setItem(`hs_${demoType}`, state.score.toString());
                }
                if (onFinishScore) onFinishScore(state.score);
              }
            }
          });

          // Filter dead enemies
          state.enemies = state.enemies.filter((e) => e.y < canvas.height + 20 && e.hp > 0);
        } else if (demoType === 'drift') {
          // Drift steering
          if (state.keys['a'] || state.keys['ArrowLeft']) state.playerX = Math.max(40, state.playerX - 5);
          if (state.keys['d'] || state.keys['ArrowRight']) state.playerX = Math.min(canvas.width - 40, state.playerX + 5);

          // Auto score tick
          state.score += 2;
          setScore(state.score);

          // Spawn Nitro Items
          if (Math.random() < 0.03) {
            state.items.push({
              x: Math.random() * 260 + 70,
              y: -20,
              vy: 4
            });
          }

          // Draw Nitro Items
          ctx.fillStyle = '#eab308';
          state.items.forEach((item, idx) => {
            item.y += item.vy;
            ctx.beginPath();
            ctx.arc(item.x, item.y, 8, 0, Math.PI * 2);
            ctx.fill();

            if (Math.hypot(state.playerX - item.x, state.playerY - item.y) < 22) {
              state.score += 200;
              setScore(state.score);
              state.items.splice(idx, 1);
              confetti({ particleCount: 15, spread: 40, origin: { y: 0.8 } });
            }
          });

          // Draw Neon Racing Car
          ctx.fillStyle = '#a855f7';
          ctx.fillRect(state.playerX - 12, state.playerY - 20, 24, 40);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(state.playerX - 8, state.playerY - 10, 16, 12);
        } else if (demoType === 'pixel') {
          // Pixel hero movement towards mouse / arrow keys
          if (state.keys['a'] || state.keys['ArrowLeft']) state.playerX = Math.max(20, state.playerX - 4);
          if (state.keys['d'] || state.keys['ArrowRight']) state.playerX = Math.min(canvas.width - 20, state.playerX + 4);

          // Spawn slimes
          if (Math.random() < 0.03) {
            state.enemies.push({
              x: Math.random() * (canvas.width - 40) + 20,
              y: Math.random() * (canvas.height - 40) + 20,
              hp: 1
            });
          }

          // Draw Hero Pixel character
          ctx.fillStyle = '#eab308'; // Helmet
          ctx.fillRect(state.playerX - 8, state.playerY - 12, 16, 8);
          ctx.fillStyle = '#3b82f6'; // Armor
          ctx.fillRect(state.playerX - 8, state.playerY - 4, 16, 16);

          // Draw Enemies (Slimes)
          state.enemies.forEach((slime, idx) => {
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(slime.x - 8, slime.y - 8, 16, 16);

            // Auto slash nearby
            if (Math.hypot(state.playerX - slime.x, state.playerY - slime.y) < 30) {
              state.score += 150;
              setScore(state.score);
              state.enemies.splice(idx, 1);
            }
          });
        } else if (demoType === 'puzzle') {
          // Draw Puzzle Nodes
          state.puzzleNodes.forEach((node) => {
            ctx.save();
            ctx.translate(node.x, node.y);
            ctx.rotate((node.angle * Math.PI) / 180);

            // Node ring
            ctx.fillStyle = node.angle === node.target ? '#10b981' : '#f59e0b';
            ctx.beginPath();
            ctx.arc(0, 0, 22, 0, Math.PI * 2);
            ctx.fill();

            // Refractor mirror line
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(-15, 0);
            ctx.lineTo(15, 0);
            ctx.stroke();

            ctx.restore();
          });
        }
      }

      // Draw Particles
      state.particles.forEach((p, idx) => {
        p.life--;
        if (p.text) {
          p.y += p.vy;
          ctx.fillStyle = '#10b981';
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText(p.text, p.x, p.y);
        } else {
          p.x += p.vx;
          p.y += p.vy;
          ctx.fillStyle = p.color || '#38bdf8';
          ctx.fillRect(p.x, p.y, 4, 4);
        }
        if (p.life <= 0) state.particles.splice(idx, 1);
      });

      // Overlay if not started
      if (!isPlaying && !gameOver) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`🎮 ${gameTitle}`, canvas.width / 2, canvas.height / 2 - 20);
        ctx.font = '13px sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('点击下方【开始体验Demo】启动即时试玩', canvas.width / 2, canvas.height / 2 + 15);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, gameOver, demoType]);

  return (
    <div className="bg-slate-900/90 border border-slate-700/60 rounded-2xl p-4 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Canvas Top Bar */}
      <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Zap className="w-3.5 h-3.5 text-cyan-400" /> Web 试玩 Engine
          </span>
          <span className="text-sm font-bold text-slate-200">{gameTitle}</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/50">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">最高分:</span>
            <span className="text-amber-400 font-extrabold">{highScore}</span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/50">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">得分:</span>
            <span className="text-cyan-400 font-extrabold">{score}</span>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="relative flex justify-center items-center bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-inner">
        <canvas
          ref={canvasRef}
          width={400}
          height={300}
          onClick={handleCanvasClick}
          className="cursor-pointer max-w-full h-auto block"
        />

        {/* Floating Health Bar if Shooter */}
        {demoType === 'shooter' && isPlaying && (
          <div className="absolute top-3 left-3 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700/60 flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-rose-500 to-amber-500 h-full transition-all duration-300"
                style={{ width: `${Math.max(0, stateRef.current.health)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Control Bar & Instructions */}
      <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p className="text-slate-400 text-center sm:text-left flex-1 font-medium bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-800">
          💡 {message}
        </p>

        <div className="flex items-center gap-2">
          {!isPlaying ? (
            <button
              onClick={handleStartGame}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-1.5 transform active:scale-95"
            >
              <Play className="w-4 h-4 fill-white" />
              {gameOver ? '重新开始试玩' : '开始体验 Demo'}
            </button>
          ) : (
            <button
              onClick={() => setIsPlaying(false)}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl transition-all border border-slate-700 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 暂停
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
