import React from 'react';
import { X, BookOpen, ThumbsUp, Calendar, User, Tag, Sparkles } from 'lucide-react';
import { Devlog } from '../types';

interface DevlogModalProps {
  devlogs: Devlog[];
  onClose: () => void;
  onLikeDevlog: (id: string) => void;
}

export const DevlogModal: React.FC<DevlogModalProps> = ({
  devlogs,
  onClose,
  onLikeDevlog
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative text-slate-100 my-auto p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-white">NEXUS 开发者更新日志</h3>
              <p className="text-xs text-slate-400">关注最新版本更迭、游戏优化进展与策划前瞻</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {devlogs.map((log) => (
            <div
              key={log.id}
              className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-5 space-y-4 hover:border-slate-700 transition-all shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  {log.tag}
                </span>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {log.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" /> {log.author}
                  </span>
                </div>
              </div>

              <h4 className="text-lg font-bold text-white">{log.title}</h4>

              <img
                src={log.image}
                alt={log.title}
                className="w-full h-48 object-cover rounded-xl border border-slate-800"
              />

              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
                {log.content}
              </p>

              <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
                <span className="text-slate-400">感谢玩家反馈让游戏越来越完美！</span>
                <button
                  onClick={() => onLikeDevlog(log.id)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-cyan-400 font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
                >
                  <ThumbsUp className="w-3.5 h-3.5" /> 给日志点赞 ({log.likes})
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
