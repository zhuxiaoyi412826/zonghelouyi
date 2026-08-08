import React, { useState } from 'react';
import { Star, ThumbsUp, MessageSquare, Send, CheckCircle2, ShieldCheck, Sparkles, Filter, Award, User, Tag } from 'lucide-react';
import { Review, Reply } from '../types';
import confetti from 'canvas-confetti';

interface ReviewSectionProps {
  gameId: string;
  gameTitle: string;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'createdAt' | 'likes' | 'replies'>) => void;
  onLikeReview: (reviewId: string) => void;
  onAddReply: (reviewId: string, replyContent: string, authorName: string) => void;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({
  gameId,
  gameTitle,
  reviews,
  onAddReview,
  onLikeReview,
  onAddReply
}) => {
  const [filterStar, setFilterStar] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'likes' | 'highest'>('recent');
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);

  // New review form state
  const [newRating, setNewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [authorName, setAuthorName] = useState<string>('');
  const [selectedAvatar, setSelectedAvatar] = useState<string>('https://api.dicebear.com/7.x/bottts/svg?seed=StarGamer');
  const [reviewTitle, setReviewTitle] = useState<string>('');
  const [reviewContent, setReviewContent] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['神作推荐', '试玩反馈']);
  const [playtimeTag, setPlaytimeTag] = useState<string>('已通关Demo');

  // Reply state
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>('');
  const [replyAuthor, setReplyAuthor] = useState<string>('热心玩家');

  const avatarOptions = [
    'https://api.dicebear.com/7.x/bottts/svg?seed=StarGamer',
    'https://api.dicebear.com/7.x/bottts/svg?seed=CyberNinja',
    'https://api.dicebear.com/7.x/bottts/svg?seed=CozyCat',
    'https://api.dicebear.com/7.x/bottts/svg?seed=PixelKnight',
    'https://api.dicebear.com/7.x/bottts/svg?seed=SpaceRanger',
    'https://api.dicebear.com/7.x/bottts/svg?seed=SoundMaster'
  ];

  const presetTags = [
    '神作推荐', '打击感极佳', '画风温馨', '音效神作', '期待正式版',
    '优化手感', '剧情感人', '解压必备', '好玩停不下来'
  ];

  const gameReviews = reviews.filter((r) => r.gameId === gameId);

  // Calculation for stats
  const totalReviews = gameReviews.length;
  const avgRating = totalReviews > 0
    ? (gameReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '5.0';

  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  gameReviews.forEach((r) => {
    const star = Math.min(5, Math.max(1, Math.round(r.rating)));
    starCounts[star as 1 | 2 | 3 | 4 | 5]++;
  });

  // Filtered & sorted reviews
  const filteredReviews = gameReviews.filter((r) => {
    if (filterStar === 'all') return true;
    return r.rating === filterStar;
  }).sort((a, b) => {
    if (sortBy === 'likes') return b.likes - a.likes;
    if (sortBy === 'highest') return b.rating - a.rating;
    return 0; // 'recent' keeps original array order or newly pushed
  });

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewContent.trim()) return;

    onAddReview({
      gameId,
      author: authorName.trim() || '匿名单机大侠',
      avatar: selectedAvatar,
      rating: newRating,
      title: reviewTitle.trim() || undefined,
      content: reviewContent.trim(),
      tags: selectedTags,
      playtimeTag: playtimeTag
    });

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 }
    });

    // Reset form
    setReviewContent('');
    setReviewTitle('');
    setShowReviewForm(false);
  };

  const handleSendReply = (reviewId: string) => {
    if (!replyText.trim()) return;
    onAddReply(reviewId, replyText.trim(), replyAuthor.trim() || '试玩玩家');
    setReplyText('');
    setReplyingId(null);
  };

  const ratingDescriptions: { [key: number]: string } = {
    1: '1星 - 存在严重瑕疵，不推荐',
    2: '2星 - 玩法尚可，需要较多优化',
    3: '3星 - 表现中规中矩，值得一试',
    4: '4星 - 制作精良，十分推荐！',
    5: '5星 - 顶级品质，神作必玩！'
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl text-slate-100">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </span>
            <h3 className="text-xl font-bold text-white">玩家互动评论与评分</h3>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            分享你对《{gameTitle}》的真知灼见，开发者实时在在线社区查看反馈！
          </p>
        </div>

        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 transform active:scale-95"
        >
          <Sparkles className="w-4 h-4" />
          {showReviewForm ? '收起评论框' : '撰写评分与评测'}
        </button>
      </div>

      {/* Ratings Overview Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950/70 p-5 rounded-2xl border border-slate-800 mb-8">
        {/* Big Score Number */}
        <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0">
          <div className="text-5xl font-black text-amber-400 tracking-tight flex items-baseline gap-1">
            {avgRating} <span className="text-lg font-semibold text-slate-500">/ 5.0</span>
          </div>
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-5 h-5 ${
                  s <= Math.round(Number(avgRating))
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-slate-400 font-medium">基于 {totalReviews} 条玩家真实试玩评价</p>
        </div>

        {/* Rating Bars */}
        <div className="space-y-1.5 flex flex-col justify-center">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = starCounts[star as 1 | 2 | 3 | 4 | 5];
            const pct = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-2 text-xs">
                <span className="w-8 text-right font-bold text-slate-400 flex items-center justify-end gap-1">
                  {star} <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
                </span>
                <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-10 text-slate-500 font-mono text-right">{pct.toFixed(0)}%</span>
              </div>
            );
          })}
        </div>

        {/* Community Sentiment Highlights */}
        <div className="flex flex-col justify-center gap-2 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-6">
          <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-cyan-400" /> 社群高频好评印象
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
              👍 推荐率 98%
            </span>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
              ⚡ 打击感极佳 (89%)
            </span>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">
              🎵 音效惊艳 (94%)
            </span>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
              ✨ 玩法创新 (91%)
            </span>
          </div>
        </div>
      </div>

      {/* Review Submission Form Drawer */}
      {showReviewForm && (
        <form
          onSubmit={handleSubmitReview}
          className="bg-slate-950 border border-cyan-500/30 rounded-2xl p-5 mb-8 shadow-2xl space-y-4 transition-all"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-bold text-lg text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" /> 发表你对《{gameTitle}》的评分与评测
            </h4>
            <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
              开发者直接回复
            </span>
          </div>

          {/* Star Selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-300">请点选星级评分：</label>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setNewRating(star)}
                    className="p-1 transition-transform hover:scale-125 focus:outline-none"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= (hoverRating || newRating)
                          ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                          : 'text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
                {ratingDescriptions[hoverRating || newRating]}
              </span>
            </div>
          </div>

          {/* User Profile Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">玩家昵称</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="例如：赛博头号玩家"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">试玩阶段标识</label>
              <select
                value={playtimeTag}
                onChange={(e) => setPlaytimeTag(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
              >
                <option value="已通关Demo">已通关Demo</option>
                <option value="试玩1小时+">试玩1小时+</option>
                <option value="首发观望玩家">首发观望玩家</option>
                <option value="深度硬核测试员">深度硬核测试员</option>
              </select>
            </div>
          </div>

          {/* Avatar Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">选择你的玩家形象</label>
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {avatarOptions.map((av, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAvatar(av)}
                  className={`w-10 h-10 rounded-full border-2 overflow-hidden transition-all p-0.5 ${
                    selectedAvatar === av
                      ? 'border-cyan-400 ring-2 ring-cyan-500/50 scale-110 bg-cyan-500/20'
                      : 'border-slate-700 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="avatar" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Preset Tags */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">添加推荐标签</label>
            <div className="flex flex-wrap gap-2">
              {presetTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Review Title & Content */}
          <div>
            <input
              type="text"
              placeholder="评价标题（可选，如：手感绝佳的独立肉鸽！）"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 mb-2 focus:outline-none focus:border-cyan-500"
            />
            <textarea
              rows={3}
              required
              placeholder="分享你具体的体验感，例如手感、画风、音乐或希望改进的细节..."
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowReviewForm(false)}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-cyan-500/30 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> 提交评测与评分
            </button>
          </div>
        </form>
      )}

      {/* Filter & Sort Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800 mb-6">
        {/* Star Filters */}
        <div className="flex items-center gap-1 overflow-x-auto text-xs">
          <span className="text-slate-400 font-medium mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> 筛选:
          </span>
          <button
            onClick={() => setFilterStar('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterStar === 'all'
                ? 'bg-cyan-500 text-white font-bold'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700'
            }`}
          >
            全部 ({gameReviews.length})
          </button>
          {[5, 4, 3].map((star) => (
            <button
              key={star}
              onClick={() => setFilterStar(star)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
                filterStar === star
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                  : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {star}★ ({starCounts[star as 1 | 2 | 3 | 4 | 5]})
            </button>
          ))}
        </div>

        {/* Sorting options */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">排序:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 focus:outline-none"
          >
            <option value="recent">最新发布</option>
            <option value="likes">最多赞同</option>
            <option value="highest">最高评分</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-10 bg-slate-950/30 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-sm">
            暂无此分类下的评测，快来抢沙发写下第一条评价吧！
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-950/80 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 transition-all shadow-md space-y-3"
            >
              {/* Review Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 p-0.5"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-100">{rev.author}</span>
                      {rev.playtimeTag && (
                        <span className="text-[11px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-cyan-400" /> {rev.playtimeTag}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-slate-500">{rev.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                  {rev.rating}.0 分
                </div>
              </div>

              {/* Review Title & Body */}
              {rev.title && <h5 className="font-bold text-slate-200 text-base">{rev.title}</h5>}
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{rev.content}</p>

              {/* Tags */}
              {rev.tags && rev.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {rev.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-md font-medium"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              {/* Developer Replies */}
              {rev.replies && rev.replies.length > 0 && (
                <div className="mt-3 pl-4 border-l-2 border-cyan-500/50 space-y-2 bg-slate-900/60 p-3 rounded-r-xl">
                  {rev.replies.map((rep) => (
                    <div key={rep.id} className="text-xs space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-cyan-400 flex items-center gap-1">
                          {rep.isDeveloper && <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 fill-cyan-500/20" />}
                          {rep.author}
                        </span>
                        <span className="text-slate-500">{rep.createdAt}</span>
                      </div>
                      <p className="text-slate-300">{rep.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
                <button
                  onClick={() => onLikeReview(rev.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                    rev.userLiked
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 ${rev.userLiked ? 'fill-cyan-400' : ''}`} />
                  觉得有用 ({rev.likes})
                </button>

                <button
                  onClick={() => setReplyingId(replyingId === rev.id ? null : rev.id)}
                  className="flex items-center gap-1 text-slate-400 hover:text-cyan-400 font-medium"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  回复评论
                </button>
              </div>

              {/* Reply Form */}
              {replyingId === rev.id && (
                <div className="mt-2 pt-2 border-t border-slate-800/60 flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="输入你的回复..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    onClick={() => handleSendReply(rev.id)}
                    className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl transition-all"
                  >
                    发送回复
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
