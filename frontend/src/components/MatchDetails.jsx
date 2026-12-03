import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Armchair, 
  Sparkles, 
  Check, 
  ChevronRight,
  Flame,
  Info
} from 'lucide-react';

export default function MatchDetails() {
  const { selectedMatch, selectStandAndProceed, setActiveTab } = useBooking();
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedMatch) {
      fetchMatchDetails(selectedMatch.id);
    }
  }, [selectedMatch]);

  const fetchMatchDetails = async (id) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/matches/${id}`);
      if (res.ok) {
        const data = await res.json();
        setMatchData(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (!selectedMatch) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back button */}
      <button
        onClick={() => setActiveTab('matches')}
        className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 group transition"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
        <span>Back to All Matches</span>
      </button>

      {/* Match Banner Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden mb-8">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {selectedMatch.tournament} • {selectedMatch.series}
            </span>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Official Ticket Sales Live</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-teko uppercase text-white tracking-wide">
            {selectedMatch.title}
          </h1>

          {/* Quick info row */}
          <div className="flex flex-wrap items-center gap-6 mt-4 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>{selectedMatch.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Match: {selectedMatch.time} (Gates Open: {selectedMatch.gatesOpen})</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-400" />
              <span>{selectedMatch.stadiumName}, {selectedMatch.city}</span>
            </div>
          </div>

          {/* Pitch & Venue Notice */}
          <div className="mt-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <p className="text-white font-semibold">Pitch & Stadium Report:</p>
              <p className="text-slate-400">{selectedMatch.pitchReport}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stand Selection Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
          <Armchair className="w-4 h-4" />
          <span>Step 1: Choose Your Stadium Stand</span>
        </div>
        <h2 className="text-3xl font-black font-teko uppercase text-white tracking-wide">
          SELECT STADIUM STAND & EXPERIENCE TIER
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Pick your preferred view: Luxury VIP Pavilion with buffet, dedicated Women & Family Safe Zone, or Roaring Fan Terrace.
        </p>
      </div>

      {/* Stands Grid */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 text-sm">
          Loading stadium stand layouts...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchData?.stands?.map((stand) => {
            const isFemaleStand = stand.isFemaleFriendly && stand.id.includes('east');
            const isPavilion = stand.id === 'stand-pavilion';

            return (
              <div
                key={stand.id}
                onClick={() => selectStandAndProceed(stand)}
                className={`glass-panel rounded-3xl p-6 border transition-all cursor-pointer flex flex-col justify-between group hover:scale-[1.02] ${
                  isFemaleStand
                    ? 'border-pink-500/40 hover:border-pink-500 bg-gradient-to-b from-pink-950/20 via-slate-900 to-slate-900'
                    : isPavilion
                    ? 'border-amber-500/40 hover:border-amber-500 bg-gradient-to-b from-amber-950/20 via-slate-900 to-slate-900'
                    : 'border-slate-800 hover:border-slate-600'
                }`}
              >
                <div>
                  {/* Top Stand Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span 
                      className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${stand.color}20`,
                        color: stand.color,
                        border: `1px solid ${stand.color}50`
                      }}
                    >
                      {stand.tier}
                    </span>

                    {isFemaleStand && (
                      <span className="text-[10px] font-bold text-pink-300 bg-pink-500/20 px-2 py-0.5 rounded-full border border-pink-500/30 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Women Safe Zone</span>
                      </span>
                    )}

                    {isPavilion && (
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Buffet Included</span>
                      </span>
                    )}
                  </div>

                  {/* Stand Name */}
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition mb-1">
                    {stand.name}
                  </h3>
                  <p className="text-xs text-slate-400 mb-3">{stand.description}</p>

                  {/* Comfort Level & Gate */}
                  <div className="p-3 bg-slate-950/60 rounded-2xl border border-slate-800/80 text-xs space-y-1 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Seating Comfort:</span>
                      <span className="text-slate-200 font-semibold">{stand.comfortLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Entry Gate:</span>
                      <span className="text-amber-400 font-semibold">{stand.gate}</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="space-y-1.5 mb-6">
                    {stand.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stand Footer */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block">Price Per Seat</span>
                    <span className="text-2xl font-black text-emerald-400">₹{stand.price}</span>
                  </div>

                  <button className="px-4 py-2 rounded-xl bg-slate-800 group-hover:bg-amber-500 text-white group-hover:text-slate-950 font-bold text-xs flex items-center gap-1 transition">
                    <span>Select Stand</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
