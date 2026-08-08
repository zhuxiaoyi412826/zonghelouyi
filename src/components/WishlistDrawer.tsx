import React from 'react';
import { X, Heart, Play, MessageSquare, Trash2, Gamepad2 } from 'lucide-react';
import { Game } from '../types';

interface WishlistDrawerProps {
  wishlistGames: Game[];
  onClose: () => void;
  onRemove: (gameId: string) => void;
  onSelectGame: (game: Game) => void;
  onOpenPlayDemo: (game: Game) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  wishlistGames,
  onClose,
  onRemove,
  onSelectGame,
  onOpenPlayDemo
}) => {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col p-6 shadow-2xl overflow-y-auto text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <Heart className="w-5 h-5 fill-rose-500" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">我的愿望单与收藏</h3>
              <p className="text-xs text-slate-400">已保存 {wishlistGames.length} 款期待的作品</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {wishlistGames.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-16 h-16 rounded-3xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-600">
              <Heart className="w-8 h-8" />
            </div>
            <p className="text-sm font-bold text-slate-300">愿望单空空如也</p>
            <p className="text-xs text-slate-500">点击游戏卡片右上角的爱心按钮，随时收藏心仪作品！</p>
          </div>
        ) : (
          <div className="space-y-4 flex-1">
            {wishlistGames.map((game) => (
              <div
                key={game.id}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex gap-3 hover:border-slate-700 transition-all relative group"
              >
                <img
                  src={game.coverImage}
                  alt={game.title}
                  className="w-20 h-20 object-cover rounded-xl border border-slate-800 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="font-bold text-sm text-slate-100 truncate">{game.title}</h4>
                  <p className="text-[11px] text-cyan-400 font-semibold truncate">{game.subtitle}</p>
                  <div className="text-[10px] text-slate-500">{game.status} • {game.releaseDate}</div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenPlayDemo(game);
                      }}
                      className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] rounded-lg flex items-center gap-1 shadow-sm"
                    >
                      <Play className="w-3 h-3 fill-white" /> 试玩
                    </button>

                    <button
                      onClick={() => {
                        onClose();
                        onSelectGame(game);
                      }}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[11px] rounded-lg border border-slate-700"
                    >
                      评测
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onRemove(game.id)}
                  className="text-slate-600 hover:text-rose-400 p-1 rounded-lg transition-colors absolute top-3 right-3"
                  title="移除"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
