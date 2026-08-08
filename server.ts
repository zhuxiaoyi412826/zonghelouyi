import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for live session persistence
let memoryReviews = [
  {
    id: "rev-server-1",
    gameId: "game-1",
    author: "云端试玩玩家",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=ServerGamer",
    rating: 5,
    title: "服务器已成功同步这套超爽试玩机制！",
    content: "游戏试玩Demo流畅度超乎想象，肉鸽弹幕和武器组合深度十足！",
    createdAt: "实时",
    likes: 12,
    tags: ["实时推荐", "云端测试"],
    playtimeTag: "在线沉浸体验",
    replies: []
  }
];

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Get reviews endpoint
app.get("/api/reviews", (req, res) => {
  res.json({ success: true, reviews: memoryReviews });
});

// Post review endpoint
app.post("/api/reviews", (req, res) => {
  const { gameId, author, avatar, rating, title, content, tags, playtimeTag } = req.body;
  if (!gameId || !content) {
    return res.status(400).json({ error: "Missing required review fields" });
  }

  const newRev = {
    id: `rev-${Date.now()}`,
    gameId,
    author: author || "匿名大侠",
    avatar: avatar || "https://api.dicebear.com/7.x/bottts/svg?seed=Gamer",
    rating: rating || 5,
    title,
    content,
    createdAt: "刚刚",
    likes: 0,
    tags: tags || [],
    playtimeTag: playtimeTag || "试玩玩家",
    replies: []
  };

  memoryReviews.unshift(newRev);
  res.json({ success: true, review: newRev });
});

// AI Game Guide Gemini endpoint
app.post("/api/ai-guide", async (req, res) => {
  try {
    const { message, games } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.json({
        reply: `【AI策划助手】对于你提到的关于《${games[0]?.title || "独立游戏"}》的问题：推荐尝试核心招式连招，并在武器升级时优先选择“弹幕伤害+范围爆发”词条，能快速击破BOSS！`
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `你是一个专业游戏独立工作室 NEXUS STUDIO 的资深游戏策划与试玩助手。
当前工作室展示的游戏列表有：${JSON.stringify(games?.map((g: any) => ({ name: g.title, subtitle: g.subtitle, features: g.features })))}
玩家发来的询问：${message}

请用亲切、热情、专业、充满幽默感的游戏开发者语气，为玩家解答通关攻略、背景设定或者关于新玩法的建议。字数控制在 150 字以内。`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    res.json({ reply: response.text || "感谢你的沟通！我们将持续完善游戏体验！" });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.json({
      reply: "【AI策划助手】试玩《星渊边缘》或《时光物语》时，尝试不同的招式组合可以带来完全不同的爽感！随时在下方写下你的试玩评价哦！"
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
