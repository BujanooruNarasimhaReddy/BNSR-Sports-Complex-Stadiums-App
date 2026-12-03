import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { 
  Ticket, 
  Calendar, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Edit3, 
  XCircle, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  Search,
  Eye,
  Plus,
  Trash2
} from 'lucide-react';

export default function MyBookingsPage() {
  const { user } = useAuth();
  const { setLastBooking, setActiveTab } = useBooking();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchPnr, setSearchPnr] = useState('');

  // Cancel Modal state
  const [cancelModalBooking, setCancelModalBooking] = useState(null);
  const [cancelReason, setCancelReason] = useState('Change of personal schedule');
  const [cancelling, setCancelling] = useState(false);
  const [cancelSuccessMsg, setCancelSuccessMsg] = useState('');

  // Modify Modal state
  const [modifyModalBooking, setModifyModalBooking] = useState(null);
  const [modifiedSeats, setModifiedSeats] = useState([]);
  const [modifying, setModifying] = useState(false);
  const [modifySuccessMsg, setModifySuccessMsg] = useState('');

  useEffect(() => {
    fetchUserBookings();
  }, [user]);

  const fetchUserBookings = async () => {
    try {
      setLoading(true);
      // Fetch user bookings or all bookings for guest/demo
      const userId = user?.id || 'all';
      const res = await fetch(`/api/bookings/user/${userId}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCancelModal = (booking) => {
    setCancelModalBooking(booking);
    setCancelSuccessMsg('');
  };

  const handleConfirmCancel = async () => {
    if (!cancelModalBooking) return;
    try {
      setCancelling(true);
      const res = await fetch(`/api/bookings/${cancelModalBooking.pnr}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: cancelReason })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Cancellation failed');
      }

      setCancelSuccessMsg(data.message);
      // Refresh list
      fetchUserBookings();
      setTimeout(() => {
        setCancelModalBooking(null);
      }, 2000);
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setCancelling(false);
    }
  };

  const handleOpenModifyModal = (booking) => {
    setModifyModalBooking(booking);
    setModifiedSeats(JSON.parse(JSON.stringify(booking.seats || [])));
    setModifySuccessMsg('');
  };

  const handleSeatNameChange = (index, value) => {
    const updated = [...modifiedSeats];
    updated[index].passengerName = value;
    setModifiedSeats(updated);
  };

  const handleSeatGenderChange = (index, value) => {
    const updated = [...modifiedSeats];
    updated[index].passengerGender = value;
    setModifiedSeats(updated);
  };

  const handleConfirmModify = async () => {
    if (!modifyModalBooking) return;
    try {
      setModifying(true);
      const res = await fetch(`/api/bookings/${modifyModalBooking.pnr}/modify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          updatedSeats: modifiedSeats,
          modificationType: 'SPECTATOR_DETAILS_UPDATE',
          notes: 'Spectator identity & gender updated by ticket holder'
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Modification failed');
      }

      setModifySuccessMsg('Ticket holder details modified successfully!');
      fetchUserBookings();
      setTimeout(() => {
        setModifyModalBooking(null);
      }, 1500);
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setModifying(false);
    }
  };

  const viewPass = (booking) => {
    setLastBooking(booking);
    setActiveTab('confirmation');
  };

  const filteredBookings = bookings.filter((b) => {
    if (!searchPnr) return true;
    return (
      b.pnr.toLowerCase().includes(searchPnr.toLowerCase()) ||
      b.matchTitle.toLowerCase().includes(searchPnr.toLowerCase()) ||
      b.id.toLowerCase().includes(searchPnr.toLowerCase())
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Ticket className="w-4 h-4" />
            <span>Ticket Self-Service Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-teko uppercase text-white tracking-wide">
            MY MATCH BOOKINGS & CANCELLATIONS
          </h1>
          <p className="text-sm text-slate-400">
            View active stadium entry passes, modify spectator details, or initiate instant refunds.
          </p>
        </div>

        {/* PNR Search */}
        <div className="relative min-w-[280px]">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchPnr}
            onChange={(e) => setSearchPnr(e.target.value)}
            placeholder="Search by PNR or Match..."
            className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-xs text-slate-400">Fetching ticket reservations...</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="py-16 text-center glass-panel rounded-3xl p-8 border border-slate-800 space-y-4">
          <Ticket className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Tickets Found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            You don't have any bookings yet. Explore upcoming cricket matches at BNSR Sports Complex and book your stadium seats now.
          </p>
          <button
            onClick={() => setActiveTab('matches')}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider transition"
          >
            Explore Cricket Matches
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBookings.map((b) => {
            const isCancelled = b.status === 'CANCELLED';

            return (
              <div
                key={b.pnr}
                className={`glass-panel rounded-3xl p-6 border transition-all ${
                  isCancelled
                    ? 'border-rose-900/40 bg-rose-950/10 opacity-75'
                    : 'border-slate-800 hover:border-amber-500/40'
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-800/80">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                        PNR: {b.pnr}
                      </span>
                      <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        isCancelled
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}>
                        {b.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{b.matchTitle}</h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      <span>{b.stadiumName}, {b.city} • {b.standName} ({b.gate})</span>
                    </p>
                  </div>

                  {/* Date & Amount */}
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">Total Paid</span>
                      <span className="text-2xl font-black font-teko text-emerald-400">₹{b.totalAmount}</span>
                    </div>

                    <button
                      onClick={() => viewPass(b)}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>View Pass</span>
                    </button>
                  </div>
                </div>

                {/* Seats and passenger details */}
                <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-8 space-y-2">
                    <span className="text-[11px] uppercase font-bold text-slate-400 block">
                      Allocated Seats ({b.seats?.length}):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {b.seats?.map((s, i) => (
                        <div
                          key={i}
                          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center gap-2"
                        >
                          <span className="font-bold text-amber-400 font-mono">
                            {s.row}{s.seatNumber}
                          </span>
                          <span className="text-slate-300 font-medium">
                            {s.passengerName || 'Spectator'}
                          </span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded uppercase font-bold ${
                            s.passengerGender === 'female' ? 'bg-pink-500/20 text-pink-300' : 'bg-blue-500/20 text-blue-300'
                          }`}>
                            {s.passengerGender}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Add-ons tag */}
                    {b.addons && b.addons.length > 0 && (
                      <p className="text-xs text-slate-400 mt-2">
                        Includes: {b.addons.map(a => `${a.quantity}x ${a.name}`).join(', ')}
                      </p>
                    )}
                  </div>

                  {/* Action buttons (Modify / Cancel) */}
                  <div className="md:col-span-4 flex items-center justify-end gap-2">
                    {!isCancelled ? (
                      <>
                        <button
                          onClick={() => handleOpenModifyModal(b)}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                          <span>Modify Details</span>
                        </button>

                        <button
                          onClick={() => handleOpenCancelModal(b)}
                          className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Cancel Ticket</span>
                        </button>
                      </>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-800/40 text-xs text-rose-300 text-right">
                        <p className="font-bold">Refund Processed</p>
                        <p className="text-[10px] text-slate-400">Ref ID: {b.refundDetails?.refundTxnId || 'REF_BNSR_PROCESSED'}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Audit log for latest & future modifications */}
                {b.modifications && b.modifications.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center gap-2">
                    <RefreshCw className="w-3 h-3 text-amber-400" />
                    <span>Last modified on {new Date(b.modifications[b.modifications.length - 1].modifiedAt).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CANCELLATION MODAL */}
      {cancelModalBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel bg-slate-900 border border-rose-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5 text-rose-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="font-bold text-lg text-white">Cancel Cricket Ticket</h3>
              </div>
              <button
                onClick={() => setCancelModalBooking(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {cancelSuccessMsg ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-base">Ticket Successfully Cancelled</h4>
                <p className="text-xs text-slate-300">{cancelSuccessMsg}</p>
              </div>
            ) : (
              <>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                  <p className="font-bold text-white">{cancelModalBooking.matchTitle}</p>
                  <p className="text-slate-400">PNR: {cancelModalBooking.pnr} • {cancelModalBooking.seats?.length} Seats</p>
                  <div className="pt-2 border-t border-slate-800 flex justify-between">
                    <span className="text-slate-400">Paid Amount:</span>
                    <span className="font-bold text-white">₹{cancelModalBooking.totalAmount}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Estimated Refund (90% Policy):</span>
                    <span>₹{Math.round(cancelModalBooking.totalAmount * 0.9)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-[10px]">
                    <span>Standard Cancellation Fee (10%):</span>
                    <span>₹{Math.round(cancelModalBooking.totalAmount * 0.1)}</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5 uppercase">
                    Reason for Cancellation
                  </label>
                  <select
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Change of personal schedule">Change of personal schedule</option>
                    <option value="Travel / transportation conflict">Travel / transportation conflict</option>
                    <option value="Booked wrong stand or seat by mistake">Booked wrong stand or seat by mistake</option>
                    <option value="Health or medical emergency">Health or medical emergency</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCancelModalBooking(null)}
                    className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700"
                  >
                    Keep My Ticket
                  </button>
                  <button
                    type="button"
                    disabled={cancelling}
                    onClick={handleConfirmCancel}
                    className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black uppercase tracking-wider transition disabled:opacity-50"
                  >
                    {cancelling ? 'PROCESSING REFUND...' : 'CONFIRM CANCELLATION'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* MODIFICATION MODAL (LATEST & FUTURE TYPE MODIFICATIONS) */}
      {modifyModalBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel bg-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5 text-amber-400">
                <Edit3 className="w-5 h-5" />
                <h3 className="font-bold text-lg text-white">Modify Spectator Details</h3>
              </div>
              <button
                onClick={() => setModifyModalBooking(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {modifySuccessMsg ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-base">{modifySuccessMsg}</h4>
              </div>
            ) : (
              <>
                <p className="text-xs text-slate-400">
                  Update ticket holder names and spectator gender for match day entry verification.
                </p>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {modifiedSeats.map((seat, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                      <div className="flex justify-between items-center text-amber-400 font-bold">
                        <span>Seat {seat.row}{seat.seatNumber}</span>
                        <span className="text-[10px] text-slate-500">{seat.category}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={seat.passengerName || ''}
                          onChange={(e) => handleSeatNameChange(i, e.target.value)}
                          placeholder="Spectator name"
                          className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-white"
                        />
                        <select
                          value={seat.passengerGender || 'male'}
                          onChange={(e) => handleSeatGenderChange(i, e.target.value)}
                          className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-white"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="child">Child</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModifyModalBooking(null)}
                    className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={modifying}
                    onClick={handleConfirmModify}
                    className="flex-1 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider transition disabled:opacity-50"
                  >
                    {modifying ? 'SAVING...' : 'SAVE MODIFICATIONS'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
