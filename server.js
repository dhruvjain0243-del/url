import express from 'express';
import cors from 'cors';
import { nanoid } from 'nanoid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'database', 'links.json');

// Initialize DB safely
if (!fs.existsSync(DB_PATH)) {
  const dbDir = path.join(__dirname, 'database');
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify([]));
}

function getLinks() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveLinks(links) {
  fs.writeFileSync(DB_PATH, JSON.stringify(links, null, 2));
}

// 1. Create Short URL
app.post('/api/shorten', (req, res) => {
  const { url } = req.body;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    new URL(url); // strict validation
  } catch (e) {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  const shortCode = nanoid(6);
  const newLink = {
    id: nanoid(),
    original_url: url,
    short_code: shortCode,
    click_count: 0,
    created_at: new Date().toISOString()
  };

  const links = getLinks();
  links.push(newLink);
  saveLinks(links);

  const baseUrl = process.env.BASE_URL || `http://localhost:${PORT}`;
  res.json({ shortUrl: `${baseUrl}/${shortCode}`, shortCode });
});

// 2. Fetch All Links (Analytics DB)
app.get('/api/links', (req, res) => {
  const links = getLinks();
  // Return sorted by newest
  res.json(links.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
});

// 3. Redirect user
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const links = getLinks();
  
  const linkIndex = links.findIndex(l => l.short_code === shortCode);
  if (linkIndex === -1) {
    return res.status(404).send('Link not found');
  }

  // Increment tracking analytics
  links[linkIndex].click_count += 1;
  saveLinks(links);

  res.redirect(links[linkIndex].original_url);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
