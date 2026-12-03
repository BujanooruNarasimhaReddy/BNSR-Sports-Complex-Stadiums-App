import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Armchair, 
  User, 
  Sparkles, 
  Check, 
  AlertCircle, 
  ChevronRight,
  Info
} from 'lucide-react';

export default function StadiumSeatSelection() {
  const { 
    selectedMatch, 
    selectedStand, 
    setSelectedStand, 
    selectedSeats, 
    toggleSeat, 
    updateSeatPassenger, 
    setActiveTab 
  } = useBooking();
  const { user } = useAuth();

  const [seatMapData, setSeatMapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [availableStands, setAvailableStands] = useState([]);

  useEffect(() => {
    if (selectedMatch && selectedStand) {
      loadSeatGrid(selectedMatch.id, selectedStand.id);
    }
    // Fetch stands list to allow quick switching
    fetchStands();
  }, [selectedMatch, selectedStand]);

  const fetchStands = async () => {
    try {
      const res = await fetch(`/api/matches/${selectedMatch?.id}/stands`);
      if (res.ok) {
        const data = await res.json();
        setAvailableStands(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const loadSeatGrid = async (matchId, standId) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/seats/${matchId}/${standId}`);
      if (res.ok) {
        const data = await res.json();
        setSeatMapData(data);
      }
    } catch (e) {
      console.error('Failed to load seats', e);
    } finally {
      setLoading(false);
    }
  };

  const handleStandSwitch = (stand) => {
    setSelectedStand(stand);
  };

  const isSelected = (seatId) => selectedSeats.some((s) => s.seatId === seatId);

  const isFemaleStand = selectedStand?.id === 'stand-east-women-family';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <button
          onClick={() => setActiveTab('match-details')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white group transition"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
          <span>Change Match / Stand Overview</span>
        </button>

        {/* Selected Match Info Pill */}
        <div className="text-right">
          <p className="text-xs text-slate-400">{selectedMatch?.date} • {selectedMatch?.time}</p>
          <p className="text-sm font-bold text-white">{selectedMatch?.title}</p>
        </div>
      </div>

      {/* Stand Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-thin">
        {availableStands.map((stand) => (
          <button
            key={stand.id}
            onClick={() => handleStandSwitch(stand)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 shrink-0 ${
              selectedStand?.id === stand.id
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25'
                : 'bg-slate-900/90 text-slate-300 hover:text-white border border-slate-800'
            }`}
          >
            <span>{stand.name}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded font-extrabold ${
              selectedStand?.id === stand.id ? 'bg-black/20 text-slate-950' : 'bg-slate-800 text-amber-400'
            }`}>
              ₹{stand.price}
            </span>
          </button>
        ))}
      </div>

      {/* Female Safe Stand Notification */}
      {isFemaleStand && (
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-pink-950/40 via-purple-950/30 to-slate-900 border border-pink-500/40 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-bold text-pink-300 flex items-center gap-2">
              <span>Dedicated Women & Family Safe Zone</span>
              <span className="text-[10px] bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full border border-pink-500/30">
                Safe Bay
              </span>
            </p>
            <p className="text-slate-300 leading-relaxed">
              This bay is exclusively reserved for female spectators, couples, and family groups. Monitored by on-ground female stewards with dedicated express turnstile entry at <strong>Gate 3</strong>.
            </p>
          </div>
        </div>
      )}

      {/* 2-Column Layout: Stadium Visualizer + Selected Seats Manager */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Stadium Visualizer */}
        <div className="lg:col-span-8 space-y-6">
          {/* Pitch Field Representation */}
          <div className="glass-panel p-4 rounded-3xl border border-slate-800 text-center relative overflow-hidden">
            <div className="relative mx-auto max-w-lg h-24 pitch-bg rounded-2xl flex flex-col items-center justify-center border border-emerald-500/30 shadow-inner">
              {/* Pitch Stumps & Crease */}
              <div className="w-3/4 h-8 bg-amber-900/40 border border-amber-600/40 rounded flex items-center justify-between px-3">
                <span className="text-xs font-mono text-amber-300">🏏 Bowling Crease</span>
                <span className="text-[10px] uppercase font-bold text-emerald-300 bg-emerald-950/70 px-2 py-0.5 rounded">
                  22-YARD CENTER PITCH
                </span>
                <span className="text-xs font-mono text-amber-300">Batting Crease 🏏</span>
              </div>
              <p className="text-[10px] text-emerald-200 mt-1 font-semibold tracking-wider">
                BOUNDARY LINE & SIGHT SCREEN FACING
              </p>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-medium">
              Ground Screen / Bowler Runup Direction
            </p>
          </div>

          {/* Seat Color Legend */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-slate-800 border border-slate-600" />
              <span className="text-slate-300">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-amber-500 border border-amber-400" />
              <span className="text-slate-300">VIP Recliner</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-pink-500 border border-pink-400" />
              <span className="text-slate-300">Female Safe Seat</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-blue-600/40 border border-blue-500/60" />
              <span className="text-slate-300">Booked (Male)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-purple-600/40 border border-purple-500/60" />
              <span className="text-slate-300">Booked (Female)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-emerald-500 shadow-md shadow-emerald-500/50" />
              <span className="text-emerald-400 font-bold">Selected</span>
            </div>
          </div>

          {/* Seat Grid Map */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 overflow-x-auto relative">
            {loading ? (
              <div className="py-20 text-center">
                <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p className="text-xs text-slate-400">Loading stand seat grid...</p>
              </div>
            ) : (
              <div className="min-w-[600px] flex flex-col gap-3 py-2">
                {seatMapData?.seatGrid?.map((rowGroup) => (
                  <div key={rowGroup.row} className="flex items-center gap-3">
                    {/* Row Letter Badge */}
                    <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {rowGroup.row}
                    </div>

                    {/* Seats in Row */}
                    <div className="flex items-center gap-2 flex-1 justify-center">
                      {rowGroup.seats.map((seat) => {
                        const selected = isSelected(seat.seatId);
                        const isBooked = seat.status === 'booked';

                        // Calculate styling
                        let seatBg = 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border-slate-700';
                        if (isBooked) {
                          if (seat.bookedByGender === 'female') {
                            seatBg = 'bg-purple-950/70 border-purple-500/40 text-purple-400 cursor-not-allowed opacity-80';
                          } else {
                            seatBg = 'bg-blue-950/70 border-blue-500/40 text-blue-400 cursor-not-allowed opacity-80';
                          }
                        } else if (selected) {
                          seatBg = 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-lg shadow-emerald-500/40 scale-110';
                        } else if (seat.isFemaleOnly) {
                          seatBg = 'bg-pink-950/60 hover:bg-pink-900/80 border-pink-500/60 text-pink-300';
                        } else if (seat.category.includes('VIP')) {
                          seatBg = 'bg-amber-950/60 hover:bg-amber-900/80 border-amber-500/60 text-amber-300';
                        }

                        return (
                          <button
                            key={seat.seatId}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat, user)}
                            onMouseEnter={() => setHoveredSeat(seat)}
                            onMouseLeave={() => setHoveredSeat(null)}
                            title={`Seat ${seat.row}${seat.seatNumber} - ₹${seat.price} (${seat.category})`}
                            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-xs font-semibold border flex flex-col items-center justify-center transition-all transform active:scale-90 relative ${seatBg}`}
                          >
                            <span className="text-[11px] font-bold">{seat.seatNumber}</span>
                            {/* Micro gender badge */}
                            {isBooked ? (
                              <span className="text-[8px] uppercase tracking-tighter">
                                {seat.bookedByGender === 'female' ? '♀' : '♂'}
                              </span>
                            ) : seat.isFemaleOnly ? (
                              <span className="text-[8px] text-pink-400">♀</span>
                            ) : seat.category.includes('VIP') ? (
                              <span className="text-[8px] text-amber-400">★</span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    {/* Row Letter Badge Right */}
                    <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {rowGroup.row}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Seat Inspector / Hover Detail */}
          {hoveredSeat && (
            <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 flex items-center justify-between text-xs animate-in fade-in">
              <div>
                <p className="font-bold text-white text-sm">
                  Seat {hoveredSeat.row}{hoveredSeat.seatNumber} • {hoveredSeat.category}
                </p>
                <p className="text-slate-400 text-xs mt-0.5">
                  {hoveredSeat.legroom} • {hoveredSeat.genderTag}
                </p>
              </div>
              <div className="text-right">
                <span className="text-amber-400 font-black text-base">₹{hoveredSeat.price}</span>
                <span className="text-[10px] text-slate-500 block">+ GST Applicable</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Selected Seats Details & Passenger Assignee */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Armchair className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Selected Seats</h3>
              </div>
              <span className="text-xs font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                {selectedSeats.length} / 8 Seats
              </span>
            </div>

            {selectedSeats.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs space-y-2">
                <Armchair className="w-8 h-8 text-slate-600 mx-auto" />
                <p>Click on any available seat in the map to select tickets.</p>
                <p className="text-[11px] text-slate-500">
                  Select seats in East Stand for dedicated female & family comfort.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                {selectedSeats.map((seat, index) => (
                  <div
                    key={seat.seatId}
                    className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                          {index + 1}
                        </span>
                        <span className="font-bold text-white text-xs">
                          Seat {seat.row}-{seat.seatNumber} ({seat.category})
                        </span>
                      </div>
                      <span className="font-bold text-emerald-400 text-xs">₹{seat.price}</span>
                    </div>

                    {/* Spectator Name & Gender inputs */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-semibold block mb-1">
                          Ticket Holder Name
                        </label>
                        <input
                          type="text"
                          value={seat.passengerName || ''}
                          onChange={(e) => updateSeatPassenger(seat.seatId, 'passengerName', e.target.value)}
                          placeholder="Spectator name"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-semibold block mb-1">
                          Gender
                        </label>
                        <select
                          value={seat.passengerGender || 'male'}
                          onChange={(e) => updateSeatPassenger(seat.seatId, 'passengerGender', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-amber-400"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="child">Child</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Price Preview */}
            {selectedSeats.length > 0 && (
              <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Seats Subtotal:</span>
                  <span className="font-semibold text-white">
                    ₹{selectedSeats.reduce((sum, s) => sum + s.price, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>GST (18%):</span>
                  <span className="font-semibold text-white">
                    ₹{Math.round(selectedSeats.reduce((sum, s) => sum + s.price, 0) * 0.18)}
                  </span>
                </div>
              </div>
            )}

            {/* Button to proceed to Movie-style Addons */}
            <button
              disabled={selectedSeats.length === 0}
              onClick={() => setActiveTab('addons')}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/25 transition active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span>ADD MOVIE/STADIUM SNACKS & MERCH</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar for Mobile & Quick Navigation */}
      {selectedSeats.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-3 sm:p-4 shadow-2xl">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">
                {selectedSeats.length} Ticket{selectedSeats.length > 1 ? 's' : ''} Selected ({selectedStand?.name})
              </p>
              <p className="text-xl sm:text-2xl font-black text-emerald-400 font-teko">
                ₹{selectedSeats.reduce((sum, s) => sum + s.price, 0)}
                <span className="text-xs text-slate-500 font-sans ml-1 font-normal">+ Taxes</span>
              </p>
            </div>

            <button
              onClick={() => setActiveTab('addons')}
              className="px-6 py-2.5 sm:py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-amber-500/20 active:scale-95 transition"
            >
              <span>Proceed to Inclusions</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
