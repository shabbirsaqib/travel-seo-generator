const path = require('path');
const fs = require('fs');

// Load .env from project root (parent of server/)
const envPath = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  require('dotenv').config({ path: envPath });
} else {
  require('dotenv').config();
}

if (!process.env.OPENAI_API_KEY) {
  console.warn('\n⚠️  OPENAI_API_KEY not found. Create a .env file in the project root with:\n   OPENAI_API_KEY=sk-your-key-here\n');
}
const express = require('express');
const cors = require('cors');

const tourRoutes = require('./routes/tour');
const seoRoutes = require('./routes/seo');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));

// API routes
app.use('/api/tour', tourRoutes);
app.use('/api/seo', seoRoutes);

// Serve built React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Travel SEO Generator running on http://localhost:${PORT}`);
});
