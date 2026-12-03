import express from 'express';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../dataHelper.js';

const router = express.Router();

// Helper to calculate refund based on match date/time
const calculateRefund = (matchDateStr, matchTimeStr, totalAmount) => {
  try {
    const matchDateTime = new Date(`${matchDateStr}T${matchTimeStr.includes('PM') ? '19:30:00' : '15:30:00'}`);
    const now = new Date();
    const diffHours = (matchDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    let refundPercent = 90; // Default > 24 hrs
    let policyNote = 'Cancelled more than 24h prior (90% refund)';

    if (diffHours < 12) {
      refundPercent = 50;
      policyNote = 'Cancelled within 12h of match commencement (50% refund)';
    } else if (diffHours < 24) {
      refundPercent = 75;
      policyNote = 'Cancelled between 12h-24h of match (75% refund)';
    }

    const refundAmount = Math.round((totalAmount * refundPercent) / 100);
    const cancellationFee = totalAmount - refundAmount;

    return {
      refundPercent,
      refundAmount,
      cancellationFee,
      policyNote
    };
  } catch (e) {
    return {
      refundPercent: 90,
      refundAmount: Math.round(totalAmount * 0.9),
      cancellationFee: Math.round(totalAmount * 0.1),
      policyNote: 'Standard 90% refund applied'
    };
  }
};

// CREATE A NEW BOOKING
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      userName,
      userEmail,
      userPhone,
      matchId,
      standId,
      seats,
      addons = [],
      paymentMethod = 'UPI QR Scanner',
      transactionId = null
    } = req.body;

    if (!matchId || !standId || !seats || seats.length === 0) {
      return res.status(400).json({ error: 'Match, stand, and at least one seat selection are required' });
    }

    const matches = readData('matches.json');
    const match = matches.find(m => m.id === matchId);
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    const stands = readData('stands.json');
    const stand = stands.find(s => s.id === standId);
    if (!stand) {
      return res.status(404).json({ error: 'Stand not found' });
    }

    const bookings = readData('bookings.json');

    // Check if any seat is already booked
    const activeBookings = bookings.filter(b => b.matchId === matchId && b.standId === standId && b.status === 'CONFIRMED');
    const alreadyBookedSeats = new Set();
    activeBookings.forEach(b => b.seats.forEach(s => alreadyBookedSeats.add(s.seatId)));

    for (const seat of seats) {
      if (alreadyBookedSeats.has(seat.seatId)) {
        return res.status(409).json({ error: `Seat ${seat.row}${seat.seatNumber} is already booked by another spectator. Please choose another seat.` });
      }
    }

    // Calculate totals
    const subtotal = seats.reduce((sum, s) => sum + (s.price || stand.price), 0);
    const addonTotal = addons.reduce((sum, a) => sum + ((a.price || 0) * (a.quantity || 1)), 0);
    const gst = Math.round((subtotal + addonTotal) * 0.18); // 18% GST
    const convenienceFee = Math.round(seats.length * 50); // 50 Rs per ticket convenience fee
    const discount = req.body.discount || 0;
    const totalAmount = subtotal + addonTotal + gst + convenienceFee - discount;

    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const pnr = `BNSR-CRIC-${randomSuffix}`;
    const bookingId = `BK-${randomSuffix}`;

    // Generate Stadium Entry Verification QR Code (for turnstile scanner)
    const ticketQrData = JSON.stringify({
      pnr,
      bookingId,
      match: match.title,
      stadium: match.stadiumName,
      stand: stand.name,
      gate: stand.gate,
      seats: seats.map(s => `${s.row}-${s.seatNumber}`).join(','),
      date: match.date,
      time: match.time,
      verifiedSignature: `BNSR_SECURE_AUTH_${uuidv4().substring(0, 8)}`
    });

    const ticketQrDataUrl = await QRCode.toDataURL(ticketQrData, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 250,
      color: {
        dark: '#1e293b',
        light: '#ffffff'
      }
    });

    const newBooking = {
      id: bookingId,
      pnr,
      userId: userId || 'usr-guest',
      userName: userName || 'Spectator',
      userEmail: userEmail || 'guest@bnsr.com',
      userPhone: userPhone || '',
      matchId: match.id,
      matchTitle: match.title,
      tournament: match.tournament,
      stadiumName: match.stadiumName,
      city: match.city,
      matchDate: match.date,
      matchTime: match.time,
      gatesOpen: match.gatesOpen,
      standId: stand.id,
      standName: stand.name,
      gate: stand.gate,
      seats,
      addons,
      subtotal,
      addonTotal,
      gst,
      convenienceFee,
      discount,
      totalAmount,
      paymentMethod,
      paymentStatus: 'CONFIRMED',
      transactionId: transactionId || `TXN_${Date.now()}`,
      status: 'CONFIRMED',
      ticketQrDataUrl,
      bookedAt: new Date().toISOString(),
      modifications: []
    };

    bookings.unshift(newBooking);
    writeData('bookings.json', bookings);

    return res.status(201).json({
      success: true,
      message: 'Cricket ticket booking confirmed successfully! Enjoy the match at BNSR Stadium.',
      booking: newBooking
    });
  } catch (err) {
    console.error('Create booking error:', err);
    return res.status(500).json({ error: 'Failed to create booking' });
  }
});

// GET ALL BOOKINGS FOR A USER
router.get('/user/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const bookings = readData('bookings.json');
    const userBookings = bookings.filter(b => b.userId === userId || userId === 'all');
    res.json(userBookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user bookings' });
  }
});

// GET BOOKING BY PNR
router.get('/:pnr', (req, res) => {
  try {
    const { pnr } = req.params;
    const bookings = readData('bookings.json');
    const booking = bookings.find(b => b.pnr.toUpperCase() === pnr.toUpperCase() || b.id.toUpperCase() === pnr.toUpperCase());
    if (!booking) {
      return res.status(404).json({ error: 'Ticket booking not found with this PNR' });
    }
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

// CANCEL BOOKING WITH REFUND CALCULATION
router.post('/:pnr/cancel', (req, res) => {
  try {
    const { pnr } = req.params;
    const { reason = 'Spectator personal reasons' } = req.body;

    const bookings = readData('bookings.json');
    const bookingIdx = bookings.findIndex(b => b.pnr.toUpperCase() === pnr.toUpperCase() || b.id.toUpperCase() === pnr.toUpperCase());

    if (bookingIdx === -1) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const booking = bookings[bookingIdx];

    if (booking.status === 'CANCELLED') {
      return res.status(400).json({ error: 'This ticket has already been cancelled.' });
    }

    // Calculate dynamic refund
    const refundDetails = calculateRefund(booking.matchDate, booking.matchTime, booking.totalAmount);

    booking.status = 'CANCELLED';
    booking.cancelledAt = new Date().toISOString();
    booking.cancellationReason = reason;
    booking.refundDetails = {
      ...refundDetails,
      refundStatus: 'PROCESSED',
      refundTxnId: `REF_BNSR_${Date.now()}`,
      refundProcessedTo: booking.paymentMethod
    };

    bookings[bookingIdx] = booking;
    writeData('bookings.json', bookings);

    return res.json({
      success: true,
      message: `Booking cancelled successfully. Refund of ₹${refundDetails.refundAmount} (${refundDetails.refundPercent}%) processed to ${booking.paymentMethod}.`,
      refund: booking.refundDetails,
      booking
    });
  } catch (err) {
    console.error('Cancel booking error:', err);
    res.status(500).json({ error: 'Failed to process ticket cancellation' });
  }
});

// MODIFY BOOKING (FUTURE / LATEST MODIFICATIONS)
// Allows updating passenger info, adding extra snacks/merch, or changing preferences
router.post('/:pnr/modify', (req, res) => {
  try {
    const { pnr } = req.params;
    const { updatedSeats, updatedAddons, modificationType = 'DETAILS_UPDATE' } = req.body;

    const bookings = readData('bookings.json');
    const bookingIdx = bookings.findIndex(b => b.pnr.toUpperCase() === pnr.toUpperCase() || b.id.toUpperCase() === pnr.toUpperCase());

    if (bookingIdx === -1) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const booking = bookings[bookingIdx];

    if (booking.status === 'CANCELLED') {
      return res.status(400).json({ error: 'Cannot modify a cancelled booking.' });
    }

    const prevSnapshot = {
      seats: [...booking.seats],
      addons: [...booking.addons],
      totalAmount: booking.totalAmount
    };

    // Update seat passenger details (e.g. name, gender changes)
    if (updatedSeats && Array.isArray(updatedSeats)) {
      booking.seats = booking.seats.map((seat, i) => {
        const matching = updatedSeats.find(u => u.seatId === seat.seatId) || updatedSeats[i];
        return matching ? { ...seat, ...matching } : seat;
      });
    }

    // Update or add new add-ons (F&B / Merchandise)
    if (updatedAddons && Array.isArray(updatedAddons)) {
      booking.addons = updatedAddons;
      const newAddonTotal = updatedAddons.reduce((sum, a) => sum + ((a.price || 0) * (a.quantity || 1)), 0);
      const diff = newAddonTotal - booking.addonTotal;
      booking.addonTotal = newAddonTotal;
      booking.totalAmount += diff;
    }

    // Add modification record
    booking.modifications = booking.modifications || [];
    booking.modifications.push({
      modifiedAt: new Date().toISOString(),
      modificationType,
      previous: prevSnapshot,
      notes: req.body.notes || 'Ticket holder details & match-day preferences updated.'
    });

    bookings[bookingIdx] = booking;
    writeData('bookings.json', bookings);

    return res.json({
      success: true,
      message: 'Booking details updated successfully!',
      booking
    });
  } catch (err) {
    console.error('Modify booking error:', err);
    res.status(500).json({ error: 'Failed to modify booking' });
  }
});

export default router;
