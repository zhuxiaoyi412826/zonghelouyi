export interface Reply {
  id: string;
  author: string;
  avatar: string;
  isDeveloper?: boolean;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Review {
  id: string;
  gameId: string;
  author: string;
  avatar: string;
  rating: number; // 1 - 5
  title?: string;
  content: string;
  createdAt: string;
  likes: number;
  userLiked?: boolean;
  tags?: string[];
  playedTimeHours?: number;
  playtimeTag?: string; // e.g., "通关Demo", "试玩1小时", "深度发烧友"
  replies: Reply[];
}

export interface Game {
  id: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  description: string;
  longDescription: string;
  coverImage: string;
  bannerImage: string;
  genre: string[];
  status: '开发中' | '抢先体验' | '即将在Steam推出' | 'Demo已开放' | '公测中';
  rating: number;
  reviewCount: number;
  ratingDistribution: { [stars: number]: number }; // percentage or count
  downloads: string;
  releaseDate: string;
  platforms: string[];
  features: string[];
  tags: string[];
  screenshots: string[];
  demoType: 'shooter' | 'drift' | 'pixel' | 'cozy' | 'puzzle';
  developerNote: string;
  systemReqs: {
    os: string;
    cpu: string;
    gpu: string;
    ram: string;
  };
}

export interface Devlog {
  id: string;
  title: string;
  date: string;
  tag: string;
  summary: string;
  content: string;
  author: string;
  image: string;
  likes: number;
}

export interface FeatureRequest {
  id: string;
  gameId: string;
  gameTitle: string;
  title: string;
  description: string;
  author: string;
  votes: number;
  userVoted?: boolean;
  status: '考虑中' | '开发计划中' | '已上线' | '社区高票';
  createdAt: string;
}

export interface LiveActivity {
  id: string;
  type: 'review' | 'rating' | 'wishlist' | 'play_demo';
  user: string;
  avatar: string;
  gameTitle: string;
  gameId: string;
  content: string;
  rating?: number;
  timeAgo: string;
}
