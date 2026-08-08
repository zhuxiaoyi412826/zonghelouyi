import React, { useState } from 'react';
import { X, Star, Gamepad2, Play, MessageSquare, Heart, Download, CheckCircle, Info, ShieldAlert, Sparkles, Share2 } from 'lucide-react';
import { Game, Review } from '../types';
import { PlayableDemoCanvas } from './PlayableDemoCanvas';
import { ReviewSection } from './ReviewSection';

interface GameDetailModalProps {
  game: Game;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (gameId: string) => void;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'createdAt' | 'likes' | 'replies'>) => void;
  onLikeReview: (reviewId: string) => void;
  onAddReply: (reviewId: string, replyContent: string, authorName: string) => void;
  initialTab?: 'overview' | 'demo' | 'reviews';
}

export const GameDetailModal: React.FC<GameDetailModalProps> = ({
  game,
  onClose,
  isWishlisted,
  onToggleWishlist,
  reviews,
  onAddReview,
  onLikeReview,
  onAddReply,
  initialTab = 'overview'
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'demo' | 'reviews'>(initialTab);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative text-slate-100 my-auto flex flex-col">
        {/* Sticky Header Close Bar */}
        <div className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Gamepad2 className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-black text-lg text-white">{game.title}</h2>
              <p className="text-xs text-cyan-400 font-medium">{game.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs flex items-center gap-1 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copiedShare ? '已复制分享链接' : '分享'}</span>
            </button>

            <button
              onClick={() => onToggleWishlist(game.id)}
              className={`p-2 rounded-xl border transition-all ${
                isWishlisted
                  ? 'bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-500/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hero Image Banner inside Modal */}
        <div className="relative h-48 sm:h-64 bg-slate-950 overflow-hidden shrink-0">
          <img
            src={game.bannerImage}
            alt={game.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Floating Info Overlay */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 inline mr-1" />
                {game.status}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-extrabold backdrop-blur-md flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {game.rating} / 5.0
              </span>
            </div>

            <div className="text-xs text-slate-300 font-medium bg-slate-950/70 px-3 py-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
              发售时间: <span className="text-cyan-400 font-bold">{game.releaseDate}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="px-6 border-b border-slate-800 bg-slate-900/50 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3.5 px-4 font-bold text-xs border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Info className="w-4 h-4" /> 游戏概览与亮点
          </button>

          <button
            onClick={() => setActiveTab('demo')}
            className={`py-3.5 px-4 font-bold text-xs border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'demo'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Play className="w-4 h-4 fill-current" /> 在线极速试玩 Demo
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-3.5 px-4 font-bold text-xs border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'reviews'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" /> 玩家互动评论 ({reviews.filter(r => r.gameId === game.id).length})
          </button>
        </div>

        {/* Modal Tab Contents */}
        <div className="p-6 space-y-6 flex-1">
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* Developer Note Alert */}
              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 text-xs leading-relaxed">
                <span className="font-bold text-cyan-300 block mb-1">📢 开发者寄语：</span>
                {game.developerNote}
              </div>

              {/* Long Description */}
              <div>
                <h4 className="font-bold text-sm text-slate-200 mb-2">游戏背景与故事设定</h4>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                  {game.longDescription}
                </p>
              </div>

              {/* Core Features */}
              <div>
                <h4 className="font-bold text-sm text-slate-200 mb-3">核心特色玩法</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {game.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 font-medium flex items-start gap-2.5"
                    >
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Reqs */}
              <div>
                <h4 className="font-bold text-sm text-slate-200 mb-2">推荐配置需求</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                  <div>
                    <span className="text-slate-500 block">操作系统</span>
                    <span className="font-semibold text-slate-200">{game.systemReqs.os}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">处理器 (CPU)</span>
                    <span className="font-semibold text-slate-200">{game.systemReqs.cpu}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">显卡 (GPU)</span>
                    <span className="font-semibold text-slate-200">{game.systemReqs.gpu}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">内存</span>
                    <span className="font-semibold text-slate-200">{game.systemReqs.ram}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'demo' && (
            <div className="animate-fade-in space-y-4">
              <div className="flex items-center justify-between text-xs bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/20 text-cyan-300">
                <span>🎮 本试玩程序直接在网页 Canvas 引擎中运行，无需下载任何插件！</span>
                <span className="font-bold">状态: 实时无延迟渲染</span>
              </div>
              <PlayableDemoCanvas demoType={game.demoType} gameTitle={game.title} />
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="animate-fade-in">
              <ReviewSection
                gameId={game.id}
                gameTitle={game.title}
                reviews={reviews}
                onAddReview={onAddReview}
                onLikeReview={onLikeReview}
                onAddReply={onAddReply}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
