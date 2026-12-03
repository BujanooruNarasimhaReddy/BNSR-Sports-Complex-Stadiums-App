import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Utensils, 
  Car, 
  Radio, 
  ChevronRight, 
  Sparkles,
  Ticket
} from 'lucide-react';

export default function AddonsSelection() {
  const { 
    addonsList, 
    selectedAddons, 
    updateAddonQty, 
    selectedSeats, 
    selectedMatch, 
    subtotal, 
    addonTotal, 
    setActiveTab 
  } = useBooking();

  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Inclusions', icon: Sparkles },
    { id: 'Food & Beverage', label: 'Movie Popcorn & Food', icon: Utensils },
    { id: 'Merchandise', label: 'Official Team Merch', icon: ShoppingBag },
    { id: 'Parking & Travel', label: 'Stadium Parking Pass', icon: Car },
    { id: 'Special Experience', label: 'Live Commentary Radio', icon: Radio },
  ];

  const filteredAddons = activeCategory === 'all' 
    ? addonsList 
    : addonsList.filter(a => a.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28">
      {/* Back button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setActiveTab('seat-selection')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white group transition"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
          <span>Back to Seat Map</span>
        </button>

        <span className="text-xs text-amber-400 font-bold">
          Step 2 of 3: Match Day & Entertainment Inclusions
        </span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
          <Utensils className="w-4 h-4" />
          <span>Movie-Style Cinema & Stadium Add-Ons</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black font-teko uppercase text-white tracking-wide">
          ENHANCE YOUR STADIUM EXPERIENCE
        </h2>
        <p className="text-sm text-slate-400">
          Grab your jumbo popcorn, ice-chilled drinks, match-day jersey, and reserved parking delivered straight to your stand.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-thin">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Grid: Add-ons list + Live Order summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Add-ons cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredAddons.map((addon) => {
            const qty = selectedAddons[addon.id] || 0;

            return (
              <div
                key={addon.id}
                className={`glass-panel p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                  qty > 0
                    ? 'border-amber-500/60 bg-amber-500/5 shadow-lg shadow-amber-500/10'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{addon.image}</span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {addon.category}
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-sm mb-1 line-clamp-2">
                    {addon.name}
                  </h4>
                  <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                    {addon.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-lg font-black text-emerald-400">₹{addon.price}</span>

                  {/* Quantity selector */}
                  {qty === 0 ? (
                    <button
                      onClick={() => updateAddonQty(addon.id, 1)}
                      className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-amber-500 text-slate-200 hover:text-slate-950 font-bold text-xs flex items-center gap-1 transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>ADD</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-slate-900 border border-amber-500/40 rounded-xl p-1">
                      <button
                        onClick={() => updateAddonQty(addon.id, -1)}
                        className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold text-sm"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-black text-amber-400">
                        {qty}
                      </span>
                      <button
                        onClick={() => updateAddonQty(addon.id, 1)}
                        className="w-7 h-7 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-sm"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Order Summary Box */}
        <div className="lg:col-span-4">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl space-y-5">
            <h3 className="font-bold text-white text-base pb-3 border-b border-slate-800 flex items-center gap-2">
              <Ticket className="w-5 h-5 text-amber-400" />
              <span>Order Breakdown</span>
            </h3>

            {/* Match info */}
            <div className="p-3 bg-slate-900/60 rounded-2xl text-xs space-y-1">
              <p className="font-bold text-white">{selectedMatch?.title}</p>
              <p className="text-slate-400">{selectedSeats.length} Seats ({selectedSeats.map(s => `${s.row}${s.seatNumber}`).join(', ')})</p>
            </div>

            {/* Seats subtotal */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Match Tickets ({selectedSeats.length}):</span>
                <span className="font-bold text-white">₹{subtotal}</span>
              </div>

              {/* Addons summary */}
              <div className="flex justify-between text-slate-300">
                <span>Food & Merch Inclusions:</span>
                <span className="font-bold text-amber-400">₹{addonTotal}</span>
              </div>

              {/* List added addons */}
              {addonTotal > 0 && (
                <div className="pl-2 space-y-1 text-[11px] text-slate-400 border-l border-slate-800">
                  {Object.entries(selectedAddons).map(([id, qty]) => {
                    const item = addonsList.find(a => a.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="flex justify-between">
                        <span className="truncate max-w-[180px]">{qty}x {item.name}</span>
                        <span>₹{item.price * qty}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex justify-between text-slate-400">
                <span>Estimated GST (18%):</span>
                <span>₹{Math.round((subtotal + addonTotal) * 0.18)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Convenience Fee:</span>
                <span>₹{selectedSeats.length * 50}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Total Payable</span>
                <span className="text-2xl font-black text-emerald-400 font-teko">
                  ₹{subtotal + addonTotal + Math.round((subtotal + addonTotal) * 0.18) + (selectedSeats.length * 50)}
                </span>
              </div>
            </div>

            {/* Proceed to Payment CTA */}
            <button
              onClick={() => setActiveTab('checkout')}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition active:scale-95"
            >
              <span>PROCEED TO PAYMENT & UPI SCANNER</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Skip Add-ons option */}
            <button
              onClick={() => setActiveTab('checkout')}
              className="w-full text-center text-xs text-slate-400 hover:text-white transition py-1"
            >
              Skip Add-ons and Pay for Tickets Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
