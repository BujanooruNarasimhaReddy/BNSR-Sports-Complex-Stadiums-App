import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { 
  MapPin, 
  Trophy, 
  ShieldCheck, 
  Car, 
  Sparkles, 
  Check, 
  Train, 
  Flame,
  ArrowRight
} from 'lucide-react';

export default function StadiumsExplorePage() {
  const { fetchMatches, setActiveTab } = useBooking();
  const [stadiums, setStadiums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStadiums();
  }, []);

  const fetchStadiums = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/stadiums');
      if (res.ok) {
        const data = await res.json();
        setStadiums(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterByStadium = (stadiumId) => {
    fetchMatches({ stadiumId });
    setActiveTab('matches');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>WORLD CLASS ARCHITECTURE • SMART CRICKET ARENAS</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black font-teko uppercase text-white tracking-wide">
          BNSR SPORTS COMPLEX STADIUMS
        </h1>
        <p className="text-sm text-slate-300">
          Designed for maximum acoustic roar, spectator comfort, dedicated women-safe bays, high-speed automated turnstiles, and Olympic lighting.
        </p>
      </div>

      {/* Stadiums Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-400">Loading stadium facilities...</div>
      ) : (
        <div className="space-y-12">
          {stadiums.map((stadium, idx) => (
            <div
              key={stadium.id}
              className="group glass-panel rounded-3xl border border-slate-800 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Stadium Image */}
              <div className="lg:col-span-5 relative min-h-[300px] overflow-hidden bg-slate-900">
                <img
                  src={stadium.image}
                  alt={stadium.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/stadiums/stadium-night-arena.jpg';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-amber-500 text-slate-950">
                    Est. {stadium.established}
                  </span>
                  <span className="text-xs font-black text-white bg-slate-950/80 px-3 py-1 rounded-full border border-slate-700">
                    {stadium.capacity.toLocaleString()} Capacity
                  </span>
                </div>
              </div>

              {/* Stadium Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-rose-400 font-bold uppercase tracking-wider mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>{stadium.city}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white font-teko tracking-wide">
                    {stadium.name}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">{stadium.address}</p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-3 my-4 text-xs">
                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 text-[10px] uppercase font-bold block">Pitch Characteristics</span>
                      <span className="font-bold text-amber-300">{stadium.pitchType}</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 text-[10px] uppercase font-bold block">Floodlights Spec</span>
                      <span className="font-bold text-emerald-300">{stadium.floodlights}</span>
                    </div>
                  </div>

                  {/* Metro Station access */}
                  <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-300 mb-4">
                    <Train className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span>{stadium.metroStation}</span>
                  </div>

                  {/* Features list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {stadium.features?.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-pink-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Dedicated Female Safe Lounge Onsite</span>
                  </div>

                  <button
                    onClick={() => handleFilterByStadium(stadium.id)}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 transition active:scale-95 shadow-md shadow-amber-500/20"
                  >
                    <span>View Matches Here</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
