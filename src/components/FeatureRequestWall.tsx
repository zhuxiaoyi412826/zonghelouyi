import React, { useState } from 'react';
import { X, Vote, ThumbsUp, Plus, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { FeatureRequest, Game } from '../types';
import confetti from 'canvas-confetti';

interface FeatureRequestWallProps {
  features: FeatureRequest[];
  games: Game[];
  onClose: () => void;
  onVoteFeature: (id: string) => void;
  onAddFeature: (feature: Omit<FeatureRequest, 'id' | 'votes' | 'createdAt'>) => void;
}

export const FeatureRequestWall: React.FC<FeatureRequestWallProps> = ({
  features,
  games,
  onClose,
  onVoteFeature,
  onAddFeature
}) => {
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [selectedGameId, setSelectedGameId] = useState<string>(games[0]?.id || '');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [author, setAuthor] = useState<string>('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const game = games.find((g) => g.id === selectedGameId);

    onAddFeature({
      gameId: selectedGameId,
      gameTitle: game ? game.title : '全局系统',
      title: title.trim(),
      description: description.trim(),
      author: author.trim() || '热心玩家',
      status: '考虑中'
    });

    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });

    setTitle('');
    setDescription('');
    setShowAddForm(false);
  };

  const statusColors: { [key: string]: string } = {
    '社区高票': 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    '开发计划中': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    '已上线': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    '考虑中': 'bg-purple-500/20 text-purple-300 border-purple-500/40'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative text-slate-100 my-auto p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Vote className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-white">玩家功能建议与投票墙</h3>
              <p className="text-xs text-slate-400">你投出的每一票，都将决定下一代版本的研发优先权！</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> 提交新建议
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Add Feature Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="bg-slate-950 border border-purple-500/30 rounded-2xl p-5 space-y-3 shadow-xl"
          >
            <h4 className="font-bold text-sm text-purple-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> 提出新的游戏玩法建议
            </h4>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">针对哪款游戏？</label>
              <select
                value={selectedGameId}
                onChange={(e) => setSelectedGameId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
              >
                {games.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title} - {g.subtitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">建议简述标题</label>
                <input
                  type="text"
                  required
                  placeholder="例如：希望增加手柄自定义按键"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">你的玩家昵称</label>
                <input
                  type="text"
                  placeholder="游戏达人"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">详细设计说明与理由</label>
              <textarea
                rows={3}
                required
                placeholder="说明这个功能为什么有趣，能解决什么体验痛点..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
              >
                发布到投票墙
              </button>
            </div>
          </form>
        )}

        {/* Features List */}
        <div className="space-y-4">
          {features.map((feat) => (
            <div
              key={feat.id}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-slate-700 transition-all shadow-md"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
                    {feat.gameTitle}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      statusColors[feat.status] || 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {feat.status}
                  </span>
                </div>

                <h4 className="font-bold text-base text-slate-100">{feat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
                <p className="text-[11px] text-slate-500">
                  提议玩家: @{feat.author} • {feat.createdAt}
                </p>
              </div>

              {/* Vote Button */}
              <button
                onClick={() => onVoteFeature(feat.id)}
                className={`px-5 py-3 rounded-2xl border font-bold text-xs transition-all flex flex-col items-center justify-center min-w-[90px] shrink-0 ${
                  feat.userVoted
                    ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-lg shadow-purple-500/20'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-purple-500/40 hover:bg-slate-800'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 mb-0.5 ${feat.userVoted ? 'fill-purple-300' : ''}`} />
                <span>{feat.votes} 票</span>
                <span className="text-[10px] text-slate-500">{feat.userVoted ? '已投票' : '投一票'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
