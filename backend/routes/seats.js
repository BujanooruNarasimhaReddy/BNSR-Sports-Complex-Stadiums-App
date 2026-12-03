import express from 'express';
import { readData } from '../dataHelper.js';

const router = express.Router();

// Generate or fetch seat map for matchId and standId
router.get('/:matchId/:standId', (req, res) => {
  try {
    const { matchId, standId } = req.params;
    const stands = readData('stands.json');
    const stand = stands.find(s => s.id === standId);
    if (!stand) {
      return res.status(404).json({ error: 'Stand not found' });
    }

    const bookings = readData('bookings.json');
    // Get all booked seats for this match & stand
    const activeBookings = bookings.filter(
      b => b.matchId === matchId && b.standId === standId && b.status === 'CONFIRMED'
    );

    const bookedSeatMap = new Map();
    activeBookings.forEach(b => {
      b.seats.forEach(s => {
        bookedSeatMap.set(s.seatId, {
          passengerGender: s.passengerGender || 'male',
          passengerName: s.passengerName || 'Reserved'
        });
      });
    });

    // Deterministic pre-booked seats to simulate a buzzing stadium
    const isEastFemaleStand = stand.id === 'stand-east-women-family';
    const isPavilion = stand.id === 'stand-pavilion';

    const seatGrid = [];

    stand.rows.forEach((rowLetter, rIdx) => {
      const rowSeats = [];
      for (let sNum = 1; sNum <= stand.seatsPerRow; sNum++) {
        const seatId = `${stand.id}-${rowLetter}-${sNum}`;

        // Check if booked by an actual booking in JSON
        let isBooked = bookedSeatMap.has(seatId);
        let bookedGender = isBooked ? bookedSeatMap.get(seatId).passengerGender : null;

        // If not booked in json, apply realistic mock fill rate (approx 25-30% seats)
        if (!isBooked) {
          const pseudoHash = (matchId.charCodeAt(matchId.length - 1) + rowLetter.charCodeAt(0) * 7 + sNum * 13) % 100;
          if (pseudoHash < 28) {
            isBooked = true;
            // In female stand, pre-booked seats are mostly female
            if (isEastFemaleStand) {
              bookedGender = pseudoHash % 5 === 0 ? 'male' : 'female';
            } else {
              bookedGender = pseudoHash % 2 === 0 ? 'male' : 'female';
            }
          }
        }

        // Determine comfort and special attributes
        let category = 'Standard';
        let comfortScore = 3;
        let legroom = 'Standard 30" legroom';
        let price = stand.price;

        if (isPavilion) {
          category = 'VIP Recliner';
          comfortScore = 5;
          legroom = 'Luxury 38" Recliner + Footrest';
          if (rowLetter === 'A') price += 500; // Premium Front Row
        } else if (isEastFemaleStand) {
          category = 'Female & Family Padded';
          comfortScore = 4;
          legroom = 'Generous 34" Padded Comfort';
        } else if (rowLetter === 'A' || rowLetter === 'B') {
          category = 'Premium Front View';
          comfortScore = 4;
          legroom = 'Extended 32" legroom';
        }

        // Seat gender preference tag
        let genderTag = 'Neutral';
        let femaleOnlyTag = false;

        if (isEastFemaleStand) {
          femaleOnlyTag = true;
          genderTag = 'Female / Family Priority';
        } else if (sNum % 4 === 1 && (rowLetter === 'C' || rowLetter === 'D')) {
          femaleOnlyTag = true;
          genderTag = 'Women Safe Zone';
        }

        rowSeats.push({
          seatId,
          row: rowLetter,
          seatNumber: sNum,
          category,
          price,
          comfortScore,
          legroom,
          status: isBooked ? 'booked' : 'available',
          bookedByGender: bookedGender,
          isFemaleOnly: femaleOnlyTag,
          genderTag
        });
      }
      seatGrid.push({
        row: rowLetter,
        seats: rowSeats
      });
    });

    res.json({
      matchId,
      standId,
      standName: stand.name,
      gate: stand.gate,
      basePrice: stand.price,
      isFemaleFriendly: stand.isFemaleFriendly,
      comfortLevel: stand.comfortLevel,
      seatGrid
    });
  } catch (err) {
    console.error('Error generating seat grid:', err);
    res.status(500).json({ error: 'Failed to generate seat grid' });
  }
});

export default router;
