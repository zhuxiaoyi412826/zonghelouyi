import React from 'react';
import { Sparkles, Gamepad2, Star, Play, MessageSquare, Flame, Download, Users } from 'lucide-react';
import { Game } from '../types';

interface HeroBannerProps {
  featuredGame: Game;
  onSelectGame: (game: Game) => void;
  onOpenPlayDemo: (game: Game) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredGame,
  onSelectGame,
  onOpenPlayDemo
}) => {
  return (
    <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 mb-10 group">
      {/* Background Banner with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={featuredGame.bannerImage}
          alt={featuredGame.title}
          className="w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-black px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
            <Flame className="w-3.5 h-3.5 fill-rose-500" /> 本周焦点主打试玩
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5" /> {featuredGame.status}
          </span>
        </div>

        <div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {featuredGame.title}
          </h1>
          <p className="text-cyan-400 font-semibold text-sm sm:text-base mt-1">
            {featuredGame.subtitle}
          </p>
        </div>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
          {featuredGame.description}
        </p>

        {/* Tags & Rating */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium pt-1">
          <div className="flex items-center gap-1 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/30 text-amber-400 font-extrabold">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{featuredGame.rating}</span>
            <span className="text-slate-500">({featuredGame.reviewCount} 条玩家好评)</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 text-slate-300">
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>{featuredGame.downloads} 试玩体验</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {featuredGame.tags.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-lg bg-slate-800/60 text-slate-400 font-medium border border-slate-700/50">
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => onOpenPlayDemo(featuredGame)}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-sm rounded-xl shadow-xl shadow-cyan-500/30 transition-all flex items-center gap-2 transform active:scale-95"
          >
            <Play className="w-4 h-4 fill-white" /> 即刻试玩 Demo
          </button>

          <button
            onClick={() => onSelectGame(featuredGame)}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-sm rounded-xl transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" /> 查看详情与玩家评价
          </button>
        </div>
      </div>

      {/* Studio Banner Footprint Stats */}
      <div className="relative z-10 border-t border-slate-800/80 bg-slate-950/80 px-6 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs">
        <div>
          <div className="text-slate-400">已公开发布</div>
          <div className="text-lg font-black text-white mt-0.5">6 款独立精选作品</div>
        </div>
        <div>
          <div className="text-slate-400">平均玩家满意度</div>
          <div className="text-lg font-black text-amber-400 mt-0.5">4.9 / 5.0 ★</div>
        </div>
        <div>
          <div className="text-slate-400">玩家社区评论</div>
          <div className="text-lg font-black text-cyan-400 mt-0.5">1,500+ 互动条目</div>
        </div>
        <div>
          <div className="text-slate-400">累计体验玩家</div>
          <div className="text-lg font-black text-emerald-400 mt-0.5">270,000+ 人次</div>
        </div>
      </div>
    </div>
  );
};
