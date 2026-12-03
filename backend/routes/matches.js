import express from 'express';
import { readData } from '../dataHelper.js';

const router = express.Router();

// GET all matches
router.get('/', (req, res) => {
  try {
    const { tournament, format, stadiumId, search } = req.query;
    let matches = readData('matches.json');

    if (tournament && tournament !== 'all') {
      matches = matches.filter(m => m.tournament.toLowerCase().includes(tournament.toLowerCase()));
    }
    if (format && format !== 'all') {
      matches = matches.filter(m => m.format.toLowerCase() === format.toLowerCase());
    }
    if (stadiumId && stadiumId !== 'all') {
      matches = matches.filter(m => m.stadiumId === stadiumId);
    }
    if (search) {
      const q = search.toLowerCase();
      matches = matches.filter(m => 
        m.title.toLowerCase().includes(q) ||
        m.teams.team1.name.toLowerCase().includes(q) ||
        m.teams.team2.name.toLowerCase().includes(q) ||
        m.stadiumName.toLowerCase().includes(q)
      );
    }

    res.json(matches);
  } catch (err) {
    console.error('Error fetching matches:', err);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// GET add-ons (Food, Merchandise, Parking)
router.get('/addons/all', (req, res) => {
  try {
    const addons = readData('addons.json');
    res.json(addons);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch addons' });
  }
});

// GET match by id
router.get('/:id', (req, res) => {
  try {
    const matches = readData('matches.json');
    const match = matches.find(m => m.id === req.params.id);
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    const stadiums = readData('stadiums.json');
    const stadium = stadiums.find(s => s.id === match.stadiumId);

    const stands = readData('stands.json');

    res.json({
      ...match,
      stadiumDetails: stadium,
      stands
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch match details' });
  }
});

// GET stands for match
router.get('/:id/stands', (req, res) => {
  try {
    const stands = readData('stands.json');
    res.json(stands);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stands' });
  }
});

export default router;
