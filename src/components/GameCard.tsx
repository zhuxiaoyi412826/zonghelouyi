import React from 'react';
import { Star, MessageSquare, Play, Heart, Download, Sparkles, Monitor, Gamepad2 } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  isWishlisted: boolean;
  onToggleWishlist: (gameId: string) => void;
  onSelectGame: (game: Game) => void;
  onOpenPlayDemo: (game: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  isWishlisted,
  onToggleWishlist,
  onSelectGame,
  onOpenPlayDemo
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 hover:border-slate-700/90 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col group relative">
      {/* Cover Image Header */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
        <img
          src={game.coverImage}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Status Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-cyan-400 border border-cyan-500/30 backdrop-blur-md flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            {game.status}
          </span>
        </div>

        {/* Wishlist Toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(game.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
            isWishlisted
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40'
              : 'bg-slate-950/60 text-slate-300 hover:text-rose-400 border border-slate-700/60'
          }`}
          title={isWishlisted ? '从愿望单中移除' : '加入愿望单'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Rating Floating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800 text-xs">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-extrabold text-amber-400">{game.rating}</span>
          <span className="text-slate-400">({game.reviewCount}条评价)</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-extrabold text-lg text-white group-hover:text-cyan-400 transition-colors">
              {game.title}
            </h3>
            <span className="text-[10px] font-mono text-slate-500">{game.englishTitle}</span>
          </div>
          <p className="text-xs font-semibold text-cyan-500/90 mt-0.5">{game.subtitle}</p>
          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
        </div>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1.5">
          {game.genre.map((g) => (
            <span
              key={g}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/50"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Action Controls */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <button
            onClick={() => onOpenPlayDemo(game)}
            className="flex-1 py-2 px-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-1.5 active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            试玩 Demo
          </button>

          <button
            onClick={() => onSelectGame(game)}
            className="flex-1 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
            评分与评论
          </button>
        </div>
      </div>
    </div>
  );
};
