import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import Parser from 'rss-parser';
import cron from 'node-cron';
import { GoogleGenAI, Modality } from '@google/genai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Database Setup
const db = new Database('news_agent.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    link TEXT UNIQUE,
    source TEXT,
    pubDate TEXT,
    content TEXT,
    status TEXT DEFAULT 'raw', -- raw, scripted, produced, published, error
    script TEXT,
    audio_base64 TEXT,
    image_base64 TEXT,
    video_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Gemini Setup
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
  console.error('CRITICAL ERROR: GEMINI_API_KEY is missing or invalid.');
  console.error('Please check your Secrets configuration in AI Studio.');
} else {
  console.log(`Gemini API Key loaded: ${apiKey.substring(0, 4)}...`);
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// RSS Parser
const parser = new Parser();
const RSS_FEEDS = [
  'http://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml',
  'https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml'
];

// --- Services ---

async function ingestNews() {
  console.log('Running ingestion...');
  let newArticlesCount = 0;
  for (const feedUrl of RSS_FEEDS) {
    try {
      const feed = await parser.parseURL(feedUrl);
      for (const item of feed.items) {
        if (!item.title || !item.link) continue;
        
        try {
          const stmt = db.prepare(`
            INSERT INTO articles (title, link, source, pubDate, content)
            VALUES (?, ?, ?, ?, ?)
          `);
          stmt.run(item.title, item.link, feed.title || 'Unknown', item.pubDate || new Date().toISOString(), item.contentSnippet || item.content || '');
          newArticlesCount++;
        } catch (err: any) {
          if (err.code !== 'SQLITE_CONSTRAINT_UNIQUE') {
            console.error('Error inserting article:', err);
          }
        }
      }
    } catch (error) {
      console.error(`Failed to fetch feed ${feedUrl}:`, error);
    }
  }
  return newArticlesCount;
}

async function generateScript(articleId: number) {
  if (!ai) throw new Error('Gemini API Key not configured');
  
  const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(articleId) as any;
  if (!article) throw new Error('Article not found');

  const prompt = `
    You are a professional news anchor. Write a short, engaging 30-second script for a video about this news story.
    Focus on the key facts. Keep it neutral but interesting.
    
    Title: ${article.title}
    Context: ${article.content}
    Source: ${article.source}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    const script = response.text;
    
    db.prepare('UPDATE articles SET script = ?, status = ? WHERE id = ?')
      .run(script, 'scripted', articleId);
      
    return script;
  } catch (error: any) {
    console.error('Script Generation Error:', error);
    throw new Error(`Script generation failed: ${error.message}`);
  }
}

async function generateAssets(articleId: number) {
  if (!ai) throw new Error('Gemini API Key not configured');

  const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(articleId) as any;
  if (!article || !article.script) throw new Error('Article not ready for production');

  // 1. Generate Audio (TTS)
  console.log(`Generating audio for article ${articleId}...`);
  try {
    const ttsResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-tts',
      contents: [{ parts: [{ text: article.script }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    
    const audioBase64 = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (audioBase64) {
      db.prepare('UPDATE articles SET audio_base64 = ? WHERE id = ?').run(audioBase64, articleId);
    } else {
      console.error('TTS Error: No audio data received');
    }
  } catch (error: any) {
    console.error('TTS Error:', error);
    // Don't throw here, allow partial success
  }

  // 2. Generate Image
  console.log(`Generating image for article ${articleId}...`);
  try {
    const imagePrompt = `A professional news thumbnail image for a story about: ${article.title}. High quality, photorealistic, newsroom style.`;
    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: imagePrompt,
    });
    
    // Find image part
    let imageBase64 = null;
    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageBase64 = part.inlineData.data;
        break;
      }
    }

    if (imageBase64) {
      db.prepare('UPDATE articles SET image_base64 = ? WHERE id = ?').run(imageBase64, articleId);
    } else {
      console.error('Image Gen Error: No image data received');
    }
  } catch (error: any) {
    console.error('Image Gen Error:', error);
    // Don't throw here, allow partial success
  }

  db.prepare('UPDATE articles SET status = ? WHERE id = ?').run('produced', articleId);
  return { success: true };
}

// --- API Routes ---

app.get('/api/articles', (req, res) => {
  const articles = db.prepare('SELECT * FROM articles ORDER BY created_at DESC LIMIT 50').all();
  res.json(articles);
});

app.post('/api/ingest', async (req, res) => {
  try {
    const count = await ingestNews();
    res.json({ success: true, count });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/process/:id', async (req, res) => {
  try {
    const script = await generateScript(Number(req.params.id));
    res.json({ success: true, script });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/produce/:id', async (req, res) => {
  try {
    await generateAssets(Number(req.params.id));
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/publish/:id', (req, res) => {
  // Mock publish
  db.prepare("UPDATE articles SET status = 'published', video_url = 'https://youtube.com/mock-video-link' WHERE id = ?")
    .run(req.params.id);
  res.json({ success: true });
});

// --- Cron Jobs ---
// Run ingestion every 15 minutes
cron.schedule('*/15 * * * *', () => {
  console.log('Running scheduled ingestion...');
  ingestNews();
});

// --- Server Start ---

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, 'dist')));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
