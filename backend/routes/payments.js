import express from 'express';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Generate dynamic UPI QR Code
router.post('/create-upi-qr', async (req, res) => {
  try {
    const { amount, pnr, matchTitle } = req.body;
    const finalAmount = amount || 1500;
    const txnId = `TXN_UPI_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
    const upiId = 'bnsrsports.tickets@okaxis';
    const payeeName = 'BNSR SPORTS COMPLEX STADIUMS';

    // Standard NPCI UPI URI Scheme
    const upiString = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&tr=${encodeURIComponent(pnr || txnId)}&tn=${encodeURIComponent(`BNSR Cricket - ${matchTitle || 'Match Ticket'}`)}&am=${encodeURIComponent(finalAmount.toFixed(2))}&cu=INR&mc=7941`;

    // Generate high quality QR code data URL
    const qrDataUrl = await QRCode.toDataURL(upiString, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      quality: 0.95,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      },
      width: 320
    });

    res.json({
      success: true,
      qrDataUrl,
      upiString,
      upiId,
      payeeName,
      txnId,
      amount: finalAmount,
      expiresInSeconds: 300 // 5 minutes live timer
    });
  } catch (err) {
    console.error('Error generating UPI QR:', err);
    res.status(500).json({ error: 'Failed to generate dynamic UPI QR' });
  }
});

// Verify & complete payment simulation
router.post('/verify-payment', (req, res) => {
  try {
    const { txnId, paymentMethod, amount, pnr } = req.body;

    // Simulate instant secure verification
    const verifiedTxnId = txnId || `TXN_BNSR_${Date.now()}`;

    res.json({
      success: true,
      status: 'SUCCESS',
      transactionId: verifiedTxnId,
      paymentMethod: paymentMethod || 'UPI QR Scanner',
      amount,
      pnr,
      paidAt: new Date().toISOString(),
      message: 'Payment received and verified successfully by BNSR Gateway!'
    });
  } catch (err) {
    res.status(500).json({ error: 'Payment verification failed' });
  }
});

export default router;
