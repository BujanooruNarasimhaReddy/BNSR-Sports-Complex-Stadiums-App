import React, { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('matches'); // matches, match-details, seat-selection, addons, checkout, confirmation, my-bookings, stadiums, signin, register, forgot-password
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [selectedStand, setSelectedStand] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [addonsList, setAddonsList] = useState([]);
  const [selectedAddons, setSelectedAddons] = useState({}); // { [addonId]: quantity }
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [lastBooking, setLastBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load matches & addons on mount
  useEffect(() => {
    fetchMatches();
    fetchAddons();
  }, []);

  const fetchMatches = async (filters = {}) => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams(filters).toString();
      const res = await fetch(`/api/matches?${queryParams}`);
      if (res.ok) {
        const data = await res.json();
        setMatches(data);
      }
    } catch (e) {
      console.error('Failed to fetch matches', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchAddons = async () => {
    try {
      const res = await fetch('/api/matches/addons/all');
      if (res.ok) {
        const data = await res.json();
        setAddonsList(data);
      }
    } catch (e) {
      console.error('Failed to fetch addons', e);
    }
  };

  const startBooking = (match) => {
    setSelectedMatch(match);
    setSelectedStand(null);
    setSelectedSeats([]);
    setSelectedAddons({});
    setCoupon('');
    setDiscount(0);
    setActiveTab('match-details');
  };

  const selectStandAndProceed = (stand) => {
    setSelectedStand(stand);
    setSelectedSeats([]);
    setActiveTab('seat-selection');
  };

  const toggleSeat = (seat, defaultUser) => {
    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.seatId === seat.seatId);
      if (exists) {
        return prev.filter((s) => s.seatId !== seat.seatId);
      } else {
        if (prev.length >= 8) {
          alert('Maximum 8 tickets allowed per booking for BNSR Cricket matches');
          return prev;
        }
        // Attach default ticket holder info
        const isFirst = prev.length === 0;
        const passengerGender = seat.isFemaleOnly ? 'female' : (defaultUser?.gender || 'male');
        const passengerName = isFirst && defaultUser ? defaultUser.fullName : `Spectator ${prev.length + 1}`;

        return [
          ...prev,
          {
            ...seat,
            passengerName,
            passengerGender,
            passengerAge: 25
          }
        ];
      }
    });
  };

  const updateSeatPassenger = (seatId, field, value) => {
    setSelectedSeats((prev) =>
      prev.map((s) => (s.seatId === seatId ? { ...s, [field]: value } : s))
    );
  };

  const updateAddonQty = (addonId, delta) => {
    setSelectedAddons((prev) => {
      const current = prev[addonId] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[addonId];
        return copy;
      }
      return { ...prev, [addonId]: next };
    });
  };

  const applyCoupon = (code) => {
    setCouponError('');
    setCouponSuccess('');
    const trimmed = (code || coupon).trim().toUpperCase();

    if (!trimmed) {
      setCouponError('Please enter a promo code');
      return;
    }

    if (trimmed === 'BNSR50') {
      setDiscount(50);
      setCouponSuccess('₹50 Discount applied successfully!');
    } else if (trimmed === 'CRICKET10') {
      const seatTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
      const disc = Math.round(seatTotal * 0.1);
      setDiscount(disc);
      setCouponSuccess(`10% Discount of ₹${disc} applied!`);
    } else if (trimmed === 'SUPERFAN') {
      setDiscount(150);
      setCouponSuccess('Superfan ₹150 Stadium Special discount applied!');
    } else {
      setCouponError('Invalid promo code. Try BNSR50 or CRICKET10');
      setDiscount(0);
    }
  };

  // Totals calculation
  const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const addonTotal = Object.entries(selectedAddons).reduce((sum, [id, qty]) => {
    const item = addonsList.find((a) => a.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);
  const gst = Math.round((subtotal + addonTotal) * 0.18);
  const convenienceFee = selectedSeats.length > 0 ? selectedSeats.length * 50 : 0;
  const grandTotal = Math.max(0, subtotal + addonTotal + gst + convenienceFee - discount);

  const resetBookingFlow = () => {
    setSelectedMatch(null);
    setSelectedStand(null);
    setSelectedSeats([]);
    setSelectedAddons({});
    setCoupon('');
    setDiscount(0);
    setActiveTab('matches');
  };

  return (
    <BookingContext.Provider
      value={{
        activeTab,
        setActiveTab,
        matches,
        fetchMatches,
        selectedMatch,
        setSelectedMatch,
        selectedStand,
        setSelectedStand,
        selectedSeats,
        setSelectedSeats,
        addonsList,
        selectedAddons,
        updateAddonQty,
        coupon,
        setCoupon,
        discount,
        couponError,
        couponSuccess,
        applyCoupon,
        subtotal,
        addonTotal,
        gst,
        convenienceFee,
        grandTotal,
        startBooking,
        selectStandAndProceed,
        toggleSeat,
        updateSeatPassenger,
        lastBooking,
        setLastBooking,
        resetBookingFlow,
        loading
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
