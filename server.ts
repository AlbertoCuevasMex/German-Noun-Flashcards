import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_CARDS } from './src/initialCards.js';
import { Flashcard } from './src/types.js';

const PORT = 3000;
const DATA_FILE_PATH = path.join(process.cwd(), 'cards.json');

// Helper to load cards from the backend JSON store
function loadCards(): Flashcard[] {
  try {
    if (fs.existsSync(DATA_FILE_PATH)) {
      const fileData = fs.readFileSync(DATA_FILE_PATH, 'utf8');
      return JSON.parse(fileData);
    }
  } catch (error) {
    console.error('Error reading cards file from backend, falling back to initial default cards:', error);
  }
  
  // If data file doesn't exist or is corrupted, initialize with default list
  saveCardsToFile(INITIAL_CARDS);
  return INITIAL_CARDS;
}

// Helper to save cards to the backend JSON store
function saveCardsToFile(cards: Flashcard[]) {
  try {
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(cards, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing cards to backend file store:', error);
  }
}

async function startServer() {
  const app = express();
  
  // Body parsing middleware
  app.use(express.json());

  // ----------------------------------------------------
  // API Endpoints (Backend Card Store)
  // ----------------------------------------------------

  // 1. Get all cards from backend storage
  app.get('/api/cards', (req, res) => {
    const cards = loadCards();
    res.json(cards);
  });

  // 2. Add a new card to backend storage
  app.post('/api/cards', (req, res) => {
    try {
      const newCard: Flashcard = req.body;
      if (!newCard || !newCard.ending || !newCard.gender) {
        return res.status(400).json({ error: 'Missing required card properties.' });
      }
      
      const cards = loadCards();
      cards.unshift(newCard); // insert at the top
      saveCardsToFile(cards);
      
      res.status(201).json(newCard);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 3. Update an existing card in backend storage
  app.put('/api/cards/:id', (req, res) => {
    try {
      const { id } = req.params;
      const updatedFields: Partial<Flashcard> = req.body;
      
      const cards = loadCards();
      let cardIndex = cards.findIndex(c => c.id === id);
      
      if (cardIndex === -1) {
        return res.status(404).json({ error: 'Card not found.' });
      }
      
      // Merge updated fields with existing card
      cards[cardIndex] = {
        ...cards[cardIndex],
        ...updatedFields
      };
      
      saveCardsToFile(cards);
      res.json(cards[cardIndex]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 4. Delete a card from backend storage
  app.delete('/api/cards/:id', (req, res) => {
    try {
      const { id } = req.params;
      const cards = loadCards();
      const updatedCards = cards.filter(c => c.id !== id);
      
      if (cards.length === updatedCards.length) {
        return res.status(404).json({ error: 'Card not found.' });
      }
      
      saveCardsToFile(updatedCards);
      res.json({ success: true, message: `Card ${id} deleted successfully.` });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 5. Reset backend storage to initial default state
  app.post('/api/cards/reset', (req, res) => {
    try {
      saveCardsToFile(INITIAL_CARDS);
      res.json(INITIAL_CARDS);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ----------------------------------------------------
  // Vite Integration & Static Frontend Routing
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA fallback route for Express
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind to port 3000 and host 0.0.0.0
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Backend Server] German Suffix Flashcard App running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal failure starting fullstack Express backend:', err);
});
