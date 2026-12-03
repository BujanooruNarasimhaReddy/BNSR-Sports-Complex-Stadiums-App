import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { 
  Trophy, 
  Ticket, 
  MapPin, 
  ShieldCheck, 
  User, 
  LogOut, 
  Menu, 
  X, 
  ChevronRight,
  Flame,
  Armchair
} from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { activeTab, setActiveTab, selectedSeats, resetBookingFlow } = useBooking();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const navigate = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 transition-all">
      {/* Top micro-announcement banner */}
      <div className="bg-gradient-to-r from-amber-600 via-emerald-600 to-amber-700 text-slate-950 font-bold text-xs py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Flame className="w-4 h-4 animate-bounce" />
        <span>BNSR GRAND ARENA: Southern Derby & T20 International Tickets Live! Verified 100% Entry Barcode Passes.</span>
        <span className="hidden sm:inline bg-black/20 text-white px-2 py-0.5 rounded text-[10px]">Gate opens 3h before match</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div 
            onClick={() => { resetBookingFlow(); navigate('matches'); }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-emerald-600 to-slate-900 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-2xl">
                🏏
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-teko uppercase text-shadow">
                  BNSR <span className="text-amber-400">SPORTS</span> COMPLEX
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  STADIUMS
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium tracking-wide flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-400" />
                Kadapa • Pulivendula • Vijayawada • Vizag • Tirupati • Kurnool • Nandyal • Jammalamadugu
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => navigate('matches')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'matches' || activeTab === 'match-details'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Cricket Matches</span>
            </button>

            <button
              onClick={() => navigate('stadiums')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'stadiums'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Stadium Complex</span>
            </button>

            <button
              onClick={() => navigate('my-bookings')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'my-bookings'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Ticket className="w-4 h-4" />
              <span>My Tickets & Cancellation</span>
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Selected Seats Quick Cart */}
            {selectedSeats.length > 0 && (
              <button
                onClick={() => navigate('seat-selection')}
                className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/40 px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 animate-pulse transition"
              >
                <Armchair className="w-4 h-4" />
                <span>{selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''} Selected</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}

            {/* User Profile or Sign In / Register */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-200 transition"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 to-emerald-500 text-slate-950 font-bold flex items-center justify-center text-xs">
                    {user?.fullName?.charAt(0) || 'U'}
                  </div>
                  <span className="max-w-[120px] truncate">{user?.fullName?.split(' ')[0]}</span>
                  {user?.gender === 'female' ? (
                    <span className="text-[10px] bg-pink-500/20 text-pink-300 px-1.5 py-0.5 rounded border border-pink-500/30">
                      Female
                    </span>
                  ) : (
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/30">
                      Spectator
                    </span>
                  )}
                </button>

                {/* Dropdown Menu */}
                {userDropdown && (
                  <div 
                    className="absolute right-0 mt-2 w-64 glass-panel bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    onMouseLeave={() => setUserDropdown(false)}
                  >
                    <div className="p-3 border-b border-slate-800">
                      <p className="font-bold text-white text-sm">{user?.fullName}</p>
                      <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                      <div className="mt-2 text-[11px] text-amber-400 font-medium flex items-center gap-1.5">
                        <Trophy className="w-3 h-3" />
                        <span>Fan of {user?.favTeam || 'RCB'}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => { navigate('my-bookings'); setUserDropdown(false); }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg flex items-center gap-2 mt-1"
                    >
                      <Ticket className="w-4 h-4 text-emerald-400" />
                      <span>My Bookings & Match Passes</span>
                    </button>

                    <button
                      onClick={() => { logout(); setUserDropdown(false); navigate('signin'); }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center gap-2 mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('signin')}
                  className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-900 rounded-xl transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="px-4 py-2 text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl shadow-lg shadow-amber-500/20 transition transform active:scale-95"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {selectedSeats.length > 0 && (
              <button
                onClick={() => navigate('seat-selection')}
                className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 p-2 rounded-xl text-xs font-bold"
              >
                {selectedSeats.length} 🎟️
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => navigate('matches')}
            className="w-full text-left px-4 py-3 rounded-xl bg-slate-900/60 text-slate-200 font-semibold flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-amber-400" />
              <span>Cricket Matches & Fixtures</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>

          <button
            onClick={() => navigate('stadiums')}
            className="w-full text-left px-4 py-3 rounded-xl bg-slate-900/60 text-slate-200 font-semibold flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <span>BNSR Stadium Complexes</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>

          <button
            onClick={() => navigate('my-bookings')}
            className="w-full text-left px-4 py-3 rounded-xl bg-slate-900/60 text-slate-200 font-semibold flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Ticket className="w-5 h-5 text-blue-400" />
              <span>My Tickets, Cancellation & Passes</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <div className="p-3 bg-slate-900/80 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white text-sm">{user?.fullName}</p>
                    <p className="text-xs text-slate-400">{user?.email}</p>
                  </div>
                  <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold">
                    {user?.gender === 'female' ? 'Female' : 'Male'}
                  </span>
                </div>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); navigate('signin'); }}
                  className="w-full py-2.5 rounded-xl bg-rose-500/10 text-rose-400 font-bold border border-rose-500/30 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => navigate('signin')}
                  className="py-2.5 rounded-xl bg-slate-900 text-slate-200 font-semibold border border-slate-800 text-center"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-center"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
