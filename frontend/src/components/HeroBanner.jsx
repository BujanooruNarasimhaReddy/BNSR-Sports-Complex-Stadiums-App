import React from 'react';
import { ShieldCheck, Trophy, Sparkles, MapPin, QrCode, HeartHandshake } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function HeroBanner() {
  const { matches, startBooking } = useBooking();
  const featuredMatch = matches[0];

  return (
    <div className="relative overflow-hidden pt-6 pb-12">
      {/* Background radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-500/15 via-emerald-500/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Card */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-900 shadow-2xl p-6 sm:p-10 lg:p-12">
          {/* Background stadium image with dark overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity pointer-events-none"
            style={{
              backgroundImage: `url('/images/stadiums/stadium-night-arena.jpg')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OFFICIAL TICKETING PARTNER • BNSR SPORTS COMPLEX</span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-6xl font-black font-teko tracking-wide uppercase text-white leading-none">
                FEEL THE ROAR AT <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-200">
                  BNSR CRICKET STADIUMS
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                Book official match tickets with interactive real-time seat selection, dedicated female-safe family stands, luxury VIP pavilion recliners, movie-style stadium snacks, and instant dynamic UPI QR turnstile passes.
              </p>

              {/* Quick Feature Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="glass-card p-2.5 rounded-2xl flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-white">Women Safe</p>
                    <p className="text-[9px] text-slate-400">Dedicated Stands</p>
                  </div>
                </div>

                <div className="glass-card p-2.5 rounded-2xl flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-white">65,000 Seats</p>
                    <p className="text-[9px] text-slate-400">World-Class Pitch</p>
                  </div>
                </div>

                <div className="glass-card p-2.5 rounded-2xl flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-white">UPI QR Scanner</p>
                    <p className="text-[9px] text-slate-400">Zero Wait Entry</p>
                  </div>
                </div>

                <div className="glass-card p-2.5 rounded-2xl flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-white">Easy Refund</p>
                    <p className="text-[9px] text-slate-400">Instant Cancellation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Featured Blockbuster Match Highlight Card */}
            {featuredMatch && (
              <div className="lg:col-span-5">
                <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 shadow-2xl relative group hover:border-amber-500/60 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
                      ⚡ NEXT BLOCKBUSTER CLASH
                    </span>
                    <span className="text-xs text-amber-400 font-bold">
                      {featuredMatch.tournament}
                    </span>
                  </div>

                  {/* Team vs Team Layout */}
                  <div className="grid grid-cols-7 items-center text-center my-4">
                    <div className="col-span-3 space-y-2">
                      <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700/80 mx-auto flex items-center justify-center text-3xl shadow-lg">
                        {featuredMatch.teams.team1.badge}
                      </div>
                      <p className="font-bold text-sm text-white line-clamp-1">{featuredMatch.teams.team1.name}</p>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-red-500/20 text-red-300">
                        {featuredMatch.teams.team1.shortName}
                      </span>
                    </div>

                    <div className="col-span-1">
                      <span className="text-2xl font-black font-teko text-amber-400">VS</span>
                    </div>

                    <div className="col-span-3 space-y-2">
                      <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700/80 mx-auto flex items-center justify-center text-3xl shadow-lg">
                        {featuredMatch.teams.team2.badge}
                      </div>
                      <p className="font-bold text-sm text-white line-clamp-1">{featuredMatch.teams.team2.name}</p>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                        {featuredMatch.teams.team2.shortName}
                      </span>
                    </div>
                  </div>

                  {/* Match Info Ticker */}
                  <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800 text-xs space-y-1.5 my-4">
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Stadium:</span>
                      <span className="font-semibold text-white">{featuredMatch.stadiumName}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Date & Time:</span>
                      <span className="font-semibold text-amber-400">{featuredMatch.date} • {featuredMatch.time}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Tickets From:</span>
                      <span className="font-black text-emerald-400 text-sm">₹{featuredMatch.startingPrice}</span>
                    </div>
                  </div>

                  {/* Action CTA */}
                  <button
                    onClick={() => startBooking(featuredMatch)}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-2xl text-sm uppercase tracking-wider shadow-lg shadow-amber-500/25 transition active:scale-95"
                  >
                    SELECT SEATS & BOOK TICKETS
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
