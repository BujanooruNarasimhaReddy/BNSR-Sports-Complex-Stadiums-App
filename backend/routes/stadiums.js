import express from 'express';
import { readData } from '../dataHelper.js';

const router = express.Router();

// GET all stadiums
router.get('/', (req, res) => {
  try {
    const stadiums = readData('stadiums.json');
    res.json(stadiums);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stadiums' });
  }
});

// GET stadium by ID
router.get('/:id', (req, res) => {
  try {
    const stadiums = readData('stadiums.json');
    const stadium = stadiums.find(s => s.id === req.params.id);
    if (!stadium) {
      return res.status(404).json({ error: 'Stadium not found' });
    }
    res.json(stadium);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stadium' });
  }
});

export default router;
