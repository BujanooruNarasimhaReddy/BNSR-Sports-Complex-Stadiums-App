import React from 'react';
import { useBooking } from '../context/BookingContext';
import { 
  Trophy, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Printer, 
  Share2, 
  CheckCircle2, 
  Ticket, 
  Armchair, 
  ArrowLeft,
  Sparkles
} from 'lucide-react';

export default function TicketPassModal() {
  const { lastBooking, setActiveTab, resetBookingFlow } = useBooking();

  if (!lastBooking) {
    return (
      <div className="py-20 text-center text-slate-400">
        <p>No active booking found.</p>
        <button
          onClick={() => setActiveTab('matches')}
          className="mt-4 px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs"
        >
          Explore Matches
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const isFemaleStand = lastBooking.standId?.includes('east') || lastBooking.standName?.toLowerCase().includes('female');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-28">
      {/* Success Notification Bar */}
      <div className="mb-6 p-4 rounded-3xl bg-emerald-500/15 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 text-2xl font-black">
            ✓
          </div>
          <div>
            <h3 className="font-bold text-white text-base">Booking Confirmed! Match Pass Issued.</h3>
            <p className="text-xs text-emerald-300">
              Your official stadium boarding pass is ready. Show this QR code at Gate Turnstile.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Printer className="w-3.5 h-3.5 text-amber-400" />
            <span>Print E-Ticket</span>
          </button>
          <button
            onClick={() => setActiveTab('my-bookings')}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold transition"
          >
            View in My Bookings
          </button>
        </div>
      </div>

      {/* TICKET PASS BOARDING CARD */}
      <div className="relative rounded-3xl bg-slate-900 border border-amber-500/40 shadow-2xl overflow-hidden print:border-black print:bg-white print:text-black">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 p-6 text-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏏</span>
            <div>
              <span className="text-xs font-black tracking-widest uppercase block">
                BNSR SPORTS COMPLEX • OFFICIAL DIGITAL PASS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-teko uppercase leading-none text-slate-950">
                CRICKET STADIUM MATCH PASS
              </h2>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider block">PNR NUMBER</span>
            <span className="text-lg sm:text-xl font-mono font-black">{lastBooking.pnr}</span>
          </div>
        </div>

        {/* Match Main Title & Stadium Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                {lastBooking.tournament}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                {lastBooking.matchTitle}
              </h1>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{lastBooking.stadiumName}, {lastBooking.city}</span>
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-right min-w-[160px]">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Status</span>
              <span className="text-sm font-bold text-emerald-400 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>CONFIRMED</span>
              </span>
            </div>
          </div>

          {/* Key Schedule Row: Date, Match Time, Gate Entry, Gate Number */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Match Date</span>
              <span className="text-base font-black text-white">{lastBooking.matchDate}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Match Commences</span>
              <span className="text-base font-black text-amber-400">{lastBooking.matchTime}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Gates Open</span>
              <span className="text-base font-black text-emerald-400">{lastBooking.gatesOpen || '04:30 PM'}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Stadium Gate</span>
              <span className="text-base font-black text-rose-400">{lastBooking.gate}</span>
            </div>
          </div>

          {/* Stand & Seats Highlight */}
          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Armchair className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-white text-base">{lastBooking.standName}</span>
                {isFemaleStand && (
                  <span className="text-[10px] bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full border border-pink-500/40">
                    Female & Family Safe Bay
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Seats: {lastBooking.seats?.map(s => `${s.row}${s.seatNumber}`).join(', ')} ({lastBooking.seats?.length} Allocated Seats)
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Total Paid</span>
              <span className="text-2xl font-black font-teko text-emerald-400">₹{lastBooking.totalAmount}</span>
            </div>
          </div>

          {/* Ticket Holders List & QR Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-4 border-t border-slate-800">
            {/* Left: Passenger Details & Add-ons */}
            <div className="md:col-span-8 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Admitted Spectators ({lastBooking.seats?.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {lastBooking.seats?.map((seat, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-white">{seat.passengerName || `Spectator ${i + 1}`}</p>
                        <p className="text-[10px] text-slate-400">Seat {seat.row}-{seat.seatNumber}</p>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                        seat.passengerGender === 'female'
                          ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {seat.passengerGender || 'Male'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions summary */}
              {lastBooking.addons && lastBooking.addons.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Match Day Inclusions & Snacks (Show Voucher at Counter)
                  </h4>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
                    {lastBooking.addons.map((a, i) => (
                      <div key={i} className="flex justify-between text-slate-300">
                        <span>{a.quantity}x {a.name}</span>
                        <span className="font-semibold text-amber-400">₹{a.price * a.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Turnstile Entry QR Code */}
            <div className="md:col-span-4 text-center space-y-2">
              <div className="w-44 h-44 bg-white p-2.5 rounded-2xl mx-auto shadow-xl flex items-center justify-center border-2 border-slate-700">
                {lastBooking.ticketQrDataUrl ? (
                  <img
                    src={lastBooking.ticketQrDataUrl}
                    alt="Turnstile Entry Pass QR"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-xs text-slate-900 font-mono">SCAN AT TURNSTILE</div>
                )}
              </div>
              <p className="text-[10px] font-mono text-slate-400">
                TURNSTILE PASS • {lastBooking.id}
              </p>
            </div>
          </div>

          {/* Barcode representation */}
          <div className="pt-4 border-t border-slate-800">
            <div className="h-10 barcode-lines rounded-lg w-full opacity-70 bg-white" />
            <p className="text-center font-mono text-[10px] text-slate-500 mt-1">
              *BNSR-{lastBooking.pnr}-VERIFIED-2026*
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-950 text-slate-500 text-[10px] flex flex-col sm:flex-row justify-between items-center gap-2 border-t border-slate-800">
          <span>Carry original photo ID matching ticket name. Gates close 30 minutes before match.</span>
          <span>BNSR Complex Helpline: 1800-BNSR-CRIC</span>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          onClick={() => { resetBookingFlow(); setActiveTab('matches'); }}
          className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Book More Cricket Tickets</span>
        </button>

        <button
          onClick={() => setActiveTab('my-bookings')}
          className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition"
        >
          Manage Booking & Cancellation
        </button>
      </div>
    </div>
  );
}
