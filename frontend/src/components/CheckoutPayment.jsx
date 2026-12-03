import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  QrCode, 
  CreditCard, 
  Building2, 
  Wallet, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles, 
  Lock,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

export default function CheckoutPayment() {
  const { 
    selectedMatch, 
    selectedStand, 
    selectedSeats, 
    addonsList, 
    selectedAddons, 
    subtotal, 
    addonTotal, 
    gst, 
    convenienceFee, 
    discount, 
    grandTotal, 
    coupon, 
    setCoupon, 
    applyCoupon, 
    couponSuccess, 
    couponError, 
    setLastBooking, 
    setActiveTab 
  } = useBooking();

  const { user } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI, CARD, NETBANKING, WALLET
  const [upiQrData, setUpiQrData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [loadingQr, setLoadingQr] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);

  // Card form state
  const [cardData, setCardData] = useState({
    cardNumber: '4532 •••• •••• 8921',
    cardHolder: user?.fullName || 'RAHUL SHARMA',
    expiry: '08/29',
    cvv: '912'
  });

  // Net banking bank
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [selectedWallet, setSelectedWallet] = useState('Paytm');

  // Fetch dynamic QR code from backend when mounted or payment method is UPI
  useEffect(() => {
    if (paymentMethod === 'UPI') {
      fetchUpiQr();
    }
  }, [paymentMethod, grandTotal]);

  // Countdown timer for UPI QR scanner
  useEffect(() => {
    if (paymentMethod === 'UPI' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [paymentMethod, timeLeft]);

  const fetchUpiQr = async () => {
    try {
      setLoadingQr(true);
      const res = await fetch('/api/payments/create-upi-qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: grandTotal,
          pnr: `BNSR-${Math.floor(100000 + Math.random() * 900000)}`,
          matchTitle: selectedMatch?.title
        })
      });
      if (res.ok) {
        const data = await res.json();
        setUpiQrData(data);
        setTimeLeft(data.expiresInSeconds || 300);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingQr(false);
    }
  };

  const copyUpiId = () => {
    if (upiQrData?.upiId) {
      navigator.clipboard.writeText(upiQrData.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Complete Payment and Create Confirmed Booking in Node.js Backend
  const handleCompleteBooking = async () => {
    try {
      setProcessingPayment(true);

      // Prepare payload for backend
      const formattedAddons = Object.entries(selectedAddons).map(([id, qty]) => {
        const item = addonsList.find(a => a.id === id);
        return {
          id,
          name: item?.name || 'Stadium Add-on',
          price: item?.price || 0,
          quantity: qty
        };
      });

      const bookingPayload = {
        userId: user?.id || 'usr-demo-001',
        userName: user?.fullName || 'Spectator',
        userEmail: user?.email || 'spectator@bnsr.com',
        userPhone: user?.phone || '9876543210',
        matchId: selectedMatch.id,
        standId: selectedStand.id,
        seats: selectedSeats,
        addons: formattedAddons,
        discount,
        paymentMethod: paymentMethod === 'UPI' ? 'UPI Dynamic QR Scanner' : paymentMethod,
        transactionId: upiQrData?.txnId || `TXN_${paymentMethod}_${Date.now()}`
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to complete ticket booking');
      }

      // Celebratory Confetti explosion!
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore confetti errors in headless env
      }

      setLastBooking(data.booking);
      setActiveTab('confirmation');
    } catch (err) {
      alert(`Booking Error: ${err.message}`);
    } finally {
      setProcessingPayment(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28">
      {/* Back button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setActiveTab('addons')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white group transition"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
          <span>Back to Inclusions</span>
        </button>

        <span className="text-xs text-amber-400 font-bold flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit SSL Encrypted Payment Gateway</span>
        </span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
          <QrCode className="w-4 h-4" />
          <span>Step 3: Secure Payment & Instant Pass Issuance</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black font-teko uppercase text-white tracking-wide">
          SELECT PAYMENT METHOD & SCANNER
        </h2>
        <p className="text-sm text-slate-400">
          Pay via instant dynamic UPI QR Scanner (GPay / PhonePe / Paytm), Debit/Credit Card, Net Banking, or Digital Wallets.
        </p>
      </div>

      {/* Grid: Payment Selector on Left + Order Breakdown on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Payment Options */}
        <div className="lg:col-span-7 space-y-6">
          {/* Payment Method Selector Tabs */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'UPI', label: 'UPI QR Scanner', icon: QrCode, badge: 'Fastest' },
              { id: 'CARD', label: 'Cards', icon: CreditCard },
              { id: 'NETBANKING', label: 'Net Banking', icon: Building2 },
              { id: 'WALLET', label: 'Wallets', icon: Wallet },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setPaymentMethod(tab.id)}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 relative ${
                    paymentMethod === tab.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                      : 'bg-slate-900/80 text-slate-300 hover:text-white border-slate-800'
                  }`}
                >
                  {tab.badge && (
                    <span className="absolute -top-2 right-2 text-[9px] font-black uppercase bg-emerald-500 text-slate-950 px-1.5 py-0.2 rounded-full">
                      {tab.badge}
                    </span>
                  )}
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-bold leading-tight">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: UPI DYNAMIC QR SCANNER */}
          {paymentMethod === 'UPI' && (
            <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 text-center space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xl">📱</span>
                  <div className="text-left">
                    <h4 className="font-bold text-white text-sm">Dynamic UPI QR Code</h4>
                    <p className="text-[11px] text-slate-400">Scan with Google Pay, PhonePe, Paytm or BHIM</p>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/30 text-rose-300 px-3 py-1 rounded-full text-xs font-mono font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatTime(timeLeft)}</span>
                </div>
              </div>

              {/* QR Code Container */}
              <div className="relative mx-auto w-64 h-64 bg-white p-3 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-slate-800">
                {loadingQr ? (
                  <div className="text-center text-slate-800 text-xs">
                    <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Generating encrypted UPI QR...
                  </div>
                ) : upiQrData?.qrDataUrl ? (
                  <img
                    src={upiQrData.qrDataUrl}
                    alt="Scan UPI QR to Pay"
                    className="w-full h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-xs text-rose-600">Failed to generate QR</div>
                )}
              </div>

              {/* UPI ID & Amount pill */}
              <div className="flex items-center justify-center gap-3">
                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Merchant UPI:</span>
                  <span className="font-mono font-bold text-amber-400">{upiQrData?.upiId || 'bnsrsports.tickets@okaxis'}</span>
                  <button
                    onClick={copyUpiId}
                    className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                  >
                    {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* One-click simulated pay */}
              <button
                disabled={processingPayment}
                onClick={handleCompleteBooking}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 font-black rounded-2xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 active:scale-98 transition disabled:opacity-50"
              >
                {processingPayment ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>VERIFYING UPI PAYMENT & ISSUING PASS...</span>
                  </div>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>SIMULATE SCAN & COMPLETE PAYMENT (₹{grandTotal})</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* TAB 2: CREDIT / DEBIT CARDS */}
          {paymentMethod === 'CARD' && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-5">
              {/* Card visualizer */}
              <div className="w-full max-w-sm mx-auto h-44 rounded-2xl p-5 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border border-slate-700 shadow-2xl flex flex-col justify-between text-white font-mono relative overflow-hidden">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-sans font-bold">BNSR Platinum Card</span>
                  <span className="text-lg font-sans font-black italic">VISA</span>
                </div>
                <div className="text-base sm:text-lg tracking-widest font-bold my-2">
                  {cardData.cardNumber}
                </div>
                <div className="flex justify-between items-end text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 block font-sans">CARD HOLDER</span>
                    <span className="font-bold tracking-wide">{cardData.cardHolder}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block font-sans">EXPIRES</span>
                    <span className="font-bold">{cardData.expiry}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-400 uppercase font-semibold block mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardData.cardNumber}
                    onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 uppercase font-semibold block mb-1">Expiry Date</label>
                    <input
                      type="text"
                      value={cardData.expiry}
                      onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 uppercase font-semibold block mb-1">CVV</label>
                    <input
                      type="password"
                      maxLength={3}
                      value={cardData.cvv}
                      onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                </div>
              </div>

              <button
                disabled={processingPayment}
                onClick={handleCompleteBooking}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 active:scale-98 transition disabled:opacity-50"
              >
                {processingPayment ? 'PROCESSING TRANSACTION...' : `PAY ₹${grandTotal} VIA CARD`}
              </button>
            </div>
          )}

          {/* TAB 3: NET BANKING */}
          {paymentMethod === 'NETBANKING' && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-5">
              <h4 className="font-bold text-white text-sm">Select Your Bank</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {['HDFC', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'Punjab National Bank'].map((bank) => (
                  <button
                    key={bank}
                    onClick={() => setSelectedBank(bank)}
                    className={`p-3 rounded-xl border text-center font-bold transition ${
                      selectedBank === bank
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>

              <button
                disabled={processingPayment}
                onClick={handleCompleteBooking}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 active:scale-98 transition disabled:opacity-50"
              >
                {processingPayment ? 'AUTHORIZING NET BANKING...' : `PROCEED WITH ${selectedBank} (₹${grandTotal})`}
              </button>
            </div>
          )}

          {/* TAB 4: WALLETS */}
          {paymentMethod === 'WALLET' && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-5">
              <h4 className="font-bold text-white text-sm">Select Digital Wallet</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {['Paytm Wallet', 'PhonePe Wallet', 'Amazon Pay'].map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWallet(w)}
                    className={`p-3 rounded-xl border text-center font-bold transition ${
                      selectedWallet === w
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>

              <button
                disabled={processingPayment}
                onClick={handleCompleteBooking}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 active:scale-98 transition disabled:opacity-50"
              >
                {processingPayment ? 'CONNECTING WALLET...' : `PAY ₹${grandTotal} VIA ${selectedWallet}`}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary & Coupon Promo */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl space-y-5">
            <h3 className="font-bold text-white text-base pb-3 border-b border-slate-800 flex items-center justify-between">
              <span>Booking Summary</span>
              <span className="text-xs text-amber-400 font-normal">{selectedMatch?.date}</span>
            </h3>

            {/* Match info */}
            <div>
              <p className="font-bold text-white text-sm">{selectedMatch?.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">{selectedStand?.name} ({selectedStand?.gate})</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {selectedSeats.map((s) => (
                  <span key={s.seatId} className="text-[10px] bg-slate-900 border border-slate-700 px-2 py-0.5 rounded text-amber-300 font-mono font-bold">
                    {s.row}{s.seatNumber} ({s.passengerGender})
                  </span>
                ))}
              </div>
            </div>

            {/* Promo Code Box */}
            <div className="pt-3 border-t border-slate-800">
              <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1.5 flex items-center justify-between">
                <span>Promo Code / Stadium Voucher</span>
                <span className="text-[10px] text-amber-400">Use BNSR50 or CRICKET10</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white uppercase tracking-wider focus:outline-none focus:border-amber-400 font-mono"
                />
                <button
                  onClick={() => applyCoupon(coupon)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs rounded-xl border border-slate-700 transition"
                >
                  APPLY
                </button>
              </div>

              {couponSuccess && (
                <p className="text-emerald-400 text-[11px] font-medium mt-1.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {couponSuccess}
                </p>
              )}
              {couponError && (
                <p className="text-rose-400 text-[11px] font-medium mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {couponError}
                </p>
              )}
            </div>

            {/* Price Calculations */}
            <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Seat Subtotal ({selectedSeats.length} seats):</span>
                <span>₹{subtotal}</span>
              </div>
              {addonTotal > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>Match Day Inclusions (Popcorn/Food/Merch):</span>
                  <span>₹{addonTotal}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>GST (18% Govt Approved):</span>
                <span>₹{gst}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Turnstile Convenience Fee:</span>
                <span>₹{convenienceFee}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Promo Code Discount:</span>
                  <span>-₹{discount}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-sm">
                <span className="font-bold text-white uppercase">Grand Total Amount:</span>
                <span className="text-3xl font-black font-teko text-emerald-400">₹{grandTotal}</span>
              </div>
            </div>

            {/* Cancellation Guarantee Pill */}
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-300">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Free cancellation up to 24h before match start with 90% instant refund.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
