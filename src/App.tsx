import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { GameCard } from './components/GameCard';
import { GameDetailModal } from './components/GameDetailModal';
import { DevlogModal } from './components/DevlogModal';
import { FeatureRequestWall } from './components/FeatureRequestWall';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AiGameAssistantModal } from './components/AiGameAssistantModal';
import { LiveActivityTicker } from './components/LiveActivityTicker';
import { Game, Review, Devlog, FeatureRequest, LiveActivity } from './types';
import {
  INITIAL_GAMES,
  INITIAL_REVIEWS,
  INITIAL_DEVLOGS,
  INITIAL_FEATURE_REQUESTS,
  INITIAL_ACTIVITIES
} from './data/mockGames';
import { Gamepad2, Sparkles, Trophy, Heart, Flame, MessageSquare, Check, ShieldCheck } from 'lucide-react';

export default function App() {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);

  // Persistence in LocalStorage
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('nexus_reviews');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_REVIEWS;
      }
    }
    return INITIAL_REVIEWS;
  });

  const [devlogs, setDevlogs] = useState<Devlog[]>(INITIAL_DEVLOGS);
  const [features, setFeatures] = useState<FeatureRequest[]>(INITIAL_FEATURE_REQUESTS);
  const [activities, setActivities] = useState<LiveActivity[]>(INITIAL_ACTIVITIES);

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('nexus_wishlist');
    return saved ? JSON.parse(saved) : ['game-1', 'game-2'];
  });

  // UI Navigation states
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'demo' | 'reviews'>('overview');
  const [activeTab, setActiveTab] = useState<'games' | 'devlog' | 'features'>('games');

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('全部');

  const [showDevlogModal, setShowDevlogModal] = useState<boolean>(false);
  const [showFeatureModal, setShowFeatureModal] = useState<boolean>(false);
  const [showWishlistDrawer, setShowWishlistDrawer] = useState<boolean>(false);
  const [showAiGuideModal, setShowAiGuideModal] = useState<boolean>(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('nexus_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('nexus_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle wishlist
  const handleToggleWishlist = (gameId: string) => {
    const game = games.find((g) => g.id === gameId);
    if (wishlist.includes(gameId)) {
      setWishlist(wishlist.filter((id) => id !== gameId));
      showToast(`已将《${game?.title || '游戏'}》移出愿望单`);
    } else {
      setWishlist([...wishlist, gameId]);
      showToast(`✨ 成功将《${game?.title || '游戏'}》加入我的愿望单！`);

      // Add live activity
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          type: 'wishlist',
          user: '你',
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=You',
          gameTitle: game?.title || '游戏',
          gameId: gameId,
          content: '将其加入愿望单与收藏夹',
          timeAgo: '刚刚'
        },
        ...prev
      ]);
    }
  };

  // Add review
  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'createdAt' | 'likes' | 'replies'>) => {
    const newRev: Review = {
      ...newReviewData,
      id: `rev-${Date.now()}`,
      createdAt: '刚刚',
      likes: 0,
      userLiked: false,
      replies: [
        {
          id: `rep-dev-${Date.now()}`,
          author: 'Nexus开发组 (作者)',
          avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=NexusDev',
          isDeveloper: true,
          content: `非常感谢 @${newReviewData.author} 提交的评价与试玩反馈！开发者已收到，祝试玩愉快！`,
          createdAt: '1分钟前',
          likes: 3
        }
      ]
    };

    setReviews([newRev, ...reviews]);

    // Update game rating statistics
    const game = games.find((g) => g.id === newReviewData.gameId);
    if (game) {
      const updatedCount = game.reviewCount + 1;
      const updatedRating = Number(((game.rating * game.reviewCount + newReviewData.rating) / updatedCount).toFixed(1));
      setGames(
        games.map((g) => (g.id === game.id ? { ...g, reviewCount: updatedCount, rating: updatedRating } : g))
      );
    }

    showToast('🎉 评价发布成功！开发者已收到通知');

    // Push live ticker
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'review',
        user: newReviewData.author,
        avatar: newReviewData.avatar,
        gameTitle: game?.title || '游戏',
        gameId: newReviewData.gameId,
        content: `打了 ${newReviewData.rating} 星评价：“${newReviewData.content.slice(0, 20)}...”`,
        rating: newReviewData.rating,
        timeAgo: '刚刚'
      },
      ...prev
    ]);
  };

  // Like review
  const handleLikeReview = (reviewId: string) => {
    setReviews(
      reviews.map((r) => {
        if (r.id === reviewId) {
          const isLiked = r.userLiked;
          return {
            ...r,
            userLiked: !isLiked,
            likes: isLiked ? r.likes - 1 : r.likes + 1
          };
        }
        return r;
      })
    );
  };

  // Reply review
  const handleAddReply = (reviewId: string, replyContent: string, authorName: string) => {
    setReviews(
      reviews.map((r) => {
        if (r.id === reviewId) {
          return {
            ...r,
            replies: [
              ...r.replies,
              {
                id: `rep-${Date.now()}`,
                author: authorName,
                avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ReplyUser',
                content: replyContent,
                createdAt: '刚刚',
                likes: 0
              }
            ]
          };
        }
        return r;
      })
    );
    showToast('回复发送成功！');
  };

  // Devlog like
  const handleLikeDevlog = (id: string) => {
    setDevlogs(
      devlogs.map((d) => (d.id === id ? { ...d, likes: d.likes + 1 } : d))
    );
    showToast('已赞同该开发日志！');
  };

  // Vote feature
  const handleVoteFeature = (id: string) => {
    setFeatures(
      features.map((f) => {
        if (f.id === id) {
          const voted = f.userVoted;
          return {
            ...f,
            userVoted: !voted,
            votes: voted ? f.votes - 1 : f.votes + 1
          };
        }
        return f;
      })
    );
    showToast('投票成功！感谢为游戏改进献计献策');
  };

  // Add feature request
  const handleAddFeature = (newFeat: Omit<FeatureRequest, 'id' | 'votes' | 'createdAt'>) => {
    const featObj: FeatureRequest = {
      ...newFeat,
      id: `feat-${Date.now()}`,
      votes: 1,
      userVoted: true,
      createdAt: '刚刚'
    };
    setFeatures([featObj, ...features]);
    showToast('建议提交成功，已公布到投票墙！');
  };

  // Genres list for filter tabs
  const allGenres = ['全部', 'Roguelike', '模拟经营', '赛车竞速', '科幻解谜', '像素风', '国风水墨'];

  // Filtering games
  const filteredGames = games.filter((g) => {
    const matchesSearch =
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGenre = selectedGenre === '全部' || g.genre.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

  const featuredGame = games[0];
  const wishlistGamesList = games.filter((g) => wishlist.includes(g.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-white pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-cyan-500/50 text-cyan-300 text-xs sm:text-sm font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar Header */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
        genres={allGenres}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setShowWishlistDrawer(true)}
        onOpenDevlogs={() => setShowDevlogModal(true)}
        onOpenFeatures={() => setShowFeatureModal(true)}
        onOpenAiGuide={() => setShowAiGuideModal(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Featured Spotlight Banner */}
        {featuredGame && (
          <HeroBanner
            featuredGame={featuredGame}
            onSelectGame={(game) => {
              setSelectedGame(game);
              setModalTab('reviews');
            }}
            onOpenPlayDemo={(game) => {
              setSelectedGame(game);
              setModalTab('demo');
            }}
          />
        )}

        {/* Section Header */}
        <div className="flex items-center justify-between my-6 border-b border-slate-800/80 pb-3">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-cyan-400" /> 多款作品展示与试玩列表
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              可直接在卡片上开启 Demo 极速试玩，或进入评论区发表打分评测
            </p>
          </div>

          <div className="text-xs text-slate-400 font-medium hidden sm:block">
            共找到 <span className="text-cyan-400 font-bold">{filteredGames.length}</span> 款精选作品
          </div>
        </div>

        {/* Games Grid */}
        {filteredGames.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-dashed border-slate-800 text-slate-500 space-y-2">
            <Gamepad2 className="w-10 h-10 mx-auto text-slate-700" />
            <p className="font-bold text-slate-400">未找到符合搜索条件的游戏</p>
            <p className="text-xs">试试搜索“肉鸽”、“赛车”或“治愈”关键词</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isWishlisted={wishlist.includes(game.id)}
                onToggleWishlist={handleToggleWishlist}
                onSelectGame={(g) => {
                  setSelectedGame(g);
                  setModalTab('reviews');
                }}
                onOpenPlayDemo={(g) => {
                  setSelectedGame(g);
                  setModalTab('demo');
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Ticker */}
      <LiveActivityTicker
        activities={activities}
        onSelectGameById={(gameId) => {
          const game = games.find((g) => g.id === gameId);
          if (game) {
            setSelectedGame(game);
            setModalTab('reviews');
          }
        }}
      />

      {/* Modals & Drawers */}
      {selectedGame && (
        <GameDetailModal
          game={selectedGame}
          initialTab={modalTab}
          onClose={() => setSelectedGame(null)}
          isWishlisted={wishlist.includes(selectedGame.id)}
          onToggleWishlist={handleToggleWishlist}
          reviews={reviews}
          onAddReview={handleAddReview}
          onLikeReview={handleLikeReview}
          onAddReply={handleAddReply}
        />
      )}

      {showDevlogModal && (
        <DevlogModal
          devlogs={devlogs}
          onClose={() => setShowDevlogModal(false)}
          onLikeDevlog={handleLikeDevlog}
        />
      )}

      {showFeatureModal && (
        <FeatureRequestWall
          features={features}
          games={games}
          onClose={() => setShowFeatureModal(false)}
          onVoteFeature={handleVoteFeature}
          onAddFeature={handleAddFeature}
        />
      )}

      {showWishlistDrawer && (
        <WishlistDrawer
          wishlistGames={wishlistGamesList}
          onClose={() => setShowWishlistDrawer(false)}
          onRemove={handleToggleWishlist}
          onSelectGame={(g) => {
            setSelectedGame(g);
            setModalTab('reviews');
          }}
          onOpenPlayDemo={(g) => {
            setSelectedGame(g);
            setModalTab('demo');
          }}
        />
      )}

      {showAiGuideModal && (
        <AiGameAssistantModal games={games} onClose={() => setShowAiGuideModal(false)} />
      )}
    </div>
  );
}
