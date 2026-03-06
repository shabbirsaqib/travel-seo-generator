# Travel SEO Generator & Analyzer

A professional SEO content generator and analyzer for travel tour website admin panels. Generate SEO-optimized tour pages, analyze content quality, improve content with AI, and extract semantic keywords.

## Features

- **AI Tour Content Generator** – Title, slug, subtitle, description, itinerary, highlights, included/not included, meeting location, accessibility, meta tags
- **SEO Analyzer** – Score 0–100, keyword density, content length, suggestions
- **AI Content Improver** – Rewrite weak sections, improve keyword distribution and readability
- **Semantic Keyword Engine** – Extract related keywords
- **FAQ Generator** – Generate SEO-friendly FAQ questions

## Setup

1. **Install dependencies**
   ```bash
   npm run install:all
   ```
   Or manually:
   ```bash
   npm install
   cd client && npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your `OPENAI_API_KEY`.

## Development

```bash
npm run dev
```

Runs the API on `http://localhost:3001` and the React app on `http://localhost:5173`.

## Production Deployment

```bash
npm run build
NODE_ENV=production npm start
```

Or:

```bash
npm run install:all
npm run build
NODE_ENV=production npm start
```

Uses `PORT` from `.env` or defaults to 3001.

## Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: React (Vite)
- **AI**: OpenAI API
