import React, { useState, useEffect } from 'react';
import { Star, Activity, Sparkles, User, Play, MessageSquare, Flame } from 'lucide-react';
import { LiveActivity } from '../types';

interface LiveActivityTickerProps {
  activities: LiveActivity[];
  onSelectGameById: (gameId: string) => void;
}

export const LiveActivityTicker: React.FC<LiveActivityTickerProps> = ({
  activities,
  onSelectGameById
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused || activities.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % activities.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, activities.length]);

  if (activities.length === 0) return null;

  const active = activities[currentIdx];

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-sm hidden sm:block animate-fade-in">
      <div
        onClick={() => onSelectGameById(active.gameId)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="bg-slate-900/90 hover:bg-slate-900 border border-cyan-500/30 rounded-2xl p-3 shadow-2xl backdrop-blur-md cursor-pointer transition-all hover:scale-105 flex items-center gap-3 text-slate-100"
      >
        <div className="relative">
          <img
            src={active.avatar}
            alt={active.user}
            className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 p-0.5"
          />
          <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-cyan-500 flex items-center justify-center text-[8px] text-white font-bold">
            ⚡
          </span>
        </div>

        <div className="flex-1 min-w-0 text-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="font-bold text-slate-200 truncate">@{active.user}</span>
            <span className="text-[10px] text-slate-500">{active.timeAgo}</span>
          </div>
          <p className="text-[11px] text-cyan-400 font-semibold truncate mt-0.5">
            {active.gameTitle}
          </p>
          <p className="text-[11px] text-slate-300 truncate">{active.content}</p>
        </div>
      </div>
    </div>
  );
};
