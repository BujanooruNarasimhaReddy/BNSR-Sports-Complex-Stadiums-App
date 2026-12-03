import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { Trophy, Calendar, Clock, MapPin, Search, Filter, ShieldCheck, ArrowRight, Flame } from 'lucide-react';

export default function MatchList() {
  const { matches, startBooking, loading } = useBooking();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [selectedStadium, setSelectedStadium] = useState('all');
  const [visibleCount, setVisibleCount] = useState(20);
  const [stadiums, setStadiums] = useState([]);

  useEffect(() => {
    fetch('/api/stadiums')
      .then((res) => res.json())
      .then((data) => setStadiums(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredMatches = matches.filter((m) => {
    const matchSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.teams.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.teams.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.stadiumName.toLowerCase().includes(searchQuery.toLowerCase());

    let matchFormat = true;
    if (selectedFormat === 'all') {
      matchFormat = true;
    } else if (selectedFormat === 'wpl') {
      matchFormat = m.tournament.toLowerCase().includes('women') || m.title.toLowerCase().includes('(w)');
    } else {
      matchFormat = m.format.toLowerCase() === selectedFormat.toLowerCase();
    }
    const matchStadium = selectedStadium === 'all' || m.stadiumId === selectedStadium;

    return matchSearch && matchFormat && matchStadium;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Flame className="w-4 h-4" />
            <span>Cricket Fixtures & Stadium Box Office</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-teko uppercase text-white tracking-wide">
            UPCOMING MATCHES AT BNSR STADIUMS
          </h2>
          <p className="text-sm text-slate-400">
            Select your match to explore real-time stand seats, female-safe zones, and luxury pavilion tiers
          </p>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[280px]">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams, players or venue..."
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-800">
        {/* Format Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `All Fixtures (${matches.length} Matches)` },
            { id: 'T20', label: 'T20 League' },
            { id: 'T20I', label: 'T20 International' },
            { id: 'ODI', label: 'ODI Matches' },
            { id: 'Test', label: 'Test Matches' },
            { id: 'wpl', label: '🌸 Women\'s League (WPL)' }
          ].map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setSelectedFormat(fmt.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedFormat === fmt.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>

        {/* Stadium Selector */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedStadium}
            onChange={(e) => setSelectedStadium(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 rounded-xl px-3 py-1.5 focus:outline-none focus:border-amber-400"
          >
            <option value="all">All Stadiums ({stadiums.length > 0 ? `${stadiums.length} Arenas` : '11 Arenas'})</option>
            {stadiums.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.city.split(',')[0]})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Match Cards Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-400">Loading stadium fixtures...</p>
        </div>
      ) : filteredMatches.length === 0 ? (
        <div className="py-16 text-center glass-panel rounded-3xl p-8 border border-slate-800">
          <Trophy className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Matches Found</h3>
          <p className="text-xs text-slate-400 mt-1">Try resetting your filters or search query.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMatches.slice(0, visibleCount).map((match) => (
              <div
                key={match.id}
              className="glass-panel rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all p-6 shadow-xl flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div 
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-600"
              />

              <div>
                {/* Status & Tournament Bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {match.format}
                    </span>
                    <span className="text-xs text-slate-400 font-medium truncate max-w-[200px]">
                      {match.tournament}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
                    {match.badgeText}
                  </span>
                </div>

                {/* Teams Showcase */}
                <div className="grid grid-cols-7 items-center bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 mb-4">
                  {/* Team 1 */}
                  <div className="col-span-3 text-center space-y-1.5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-3xl mx-auto shadow-md">
                      {match.teams.team1.badge}
                    </div>
                    <p className="font-bold text-sm text-white line-clamp-1">{match.teams.team1.name}</p>
                    <p className="text-[11px] text-slate-400 font-medium">Capt: {match.teams.team1.captain}</p>
                  </div>

                  {/* VS */}
                  <div className="col-span-1 text-center">
                    <div className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-black font-teko text-amber-400 mx-auto">
                      VS
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div className="col-span-3 text-center space-y-1.5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-3xl mx-auto shadow-md">
                      {match.teams.team2.badge}
                    </div>
                    <p className="font-bold text-sm text-white line-clamp-1">{match.teams.team2.name}</p>
                    <p className="text-[11px] text-slate-400 font-medium">Capt: {match.teams.team2.captain}</p>
                  </div>
                </div>

                {/* Match Details Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-slate-400 text-[10px]">Date</p>
                      <p className="font-bold text-white">{match.date}</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-slate-400 text-[10px]">Match Starts</p>
                      <p className="font-bold text-white">{match.time}</p>
                    </div>
                  </div>
                </div>

                {/* Venue & Female Safe Indicator */}
                <div className="flex items-center justify-between text-xs text-slate-400 mb-4 px-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="font-medium text-slate-300">{match.stadiumName}, {match.city}</span>
                  </div>
                  <div className="flex items-center gap-1 text-pink-400 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Women Safe Stand</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-slate-500 font-bold block">
                    Starting From
                  </span>
                  <span className="text-xl font-black text-emerald-400">
                    ₹{match.startingPrice}
                  </span>
                </div>

                <button
                  onClick={() => startBooking(match)}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition active:scale-95"
                >
                  <span>Select Seats</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
          </div>

          {/* Load More & Pagination Bar */}
          {filteredMatches.length > visibleCount && (
            <div className="mt-12 p-6 glass-panel rounded-3xl border border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <p className="text-sm font-bold text-white">
                  Showing {Math.min(visibleCount, filteredMatches.length)} of {filteredMatches.length} Matches
                </p>
                <p className="text-xs text-slate-400">
                  {filteredMatches.length - visibleCount} more fixtures ready for seat reservation
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 20)}
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition active:scale-95 shadow-lg shadow-amber-500/20"
                >
                  Load Next 20 Matches
                </button>
                <button
                  onClick={() => setVisibleCount(filteredMatches.length)}
                  className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs uppercase tracking-wider transition"
                >
                  View All {filteredMatches.length} Fixtures
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
