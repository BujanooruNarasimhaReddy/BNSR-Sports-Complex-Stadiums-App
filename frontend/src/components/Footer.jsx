import React from 'react';
import { ShieldCheck, PhoneCall, Mail, MapPin, Award, HeartHandshake, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 mt-20 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏏</span>
              <span className="font-teko text-2xl text-white font-bold tracking-wider">
                BNSR SPORTS COMPLEX STADIUMS
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              India's premier high-tech cricket arena hub. Official real-time seat reservation, dedicated female-safe zones, smart turnstile entry, dynamic UPI QR payments, and instant cancellation guarantee.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <Award className="w-4 h-4" />
              <span>ICC & BCCI Compliant World-Class Arena</span>
            </div>
          </div>

          {/* Col 2: Stadium Arena Features */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Spectator Comfort & Care</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-400" />
                <span>Dedicated Women & Family Safe Zones</span>
              </li>
              <li className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-emerald-400" />
                <span>100% Guaranteed Seat Allocation</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Transparent Cancellation & Refund Policy</span>
              </li>
              <li className="flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-400" />
                <span>Movie & Stadium Food combos delivered to seat</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Stadium Complexes */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Stadium Arenas (11 Hubs)</h4>
            <ul className="space-y-1.5 text-xs max-h-48 overflow-y-auto pr-1">
              <li>
                <span className="text-white font-medium">BNSR YSR Stadium (Kadapa)</span>
                <p className="text-slate-500">Palakonda Hills View • 35,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Sports Complex (Pulivendula)</span>
                <p className="text-slate-500">JNTU Bypass Mega Arena • 30,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Amaravati Stadium (Vijayawada)</span>
                <p className="text-slate-500">Amaravati Expressway • 52,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR ACA Waterfront (Visakhapatnam)</span>
                <p className="text-slate-500">Beach Road Ocean Pavilion • 45,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Balaji Stadium (Tirupati)</span>
                <p className="text-slate-500">Alipiri Bypass • 38,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Tungabhadra (Kurnool)</span>
                <p className="text-slate-500">Riverfront View • 36,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Rayalaseema Arena (Nandyal)</span>
                <p className="text-slate-500">Allagadda Highway • 28,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Gandikota Arena (Jammalamadugu)</span>
                <p className="text-slate-500">Grand Canyon View • 25,000 Seats</p>
              </li>
              <li>
                <span className="text-white font-medium">BNSR Grand Arena (Bengaluru)</span>
                <p className="text-slate-500">Outer Ring Road • 65,000 Seats</p>
              </li>
            </ul>
          </div>

          {/* Col 4: Box Office & Emergency Helpline */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Match Day Helpdesk</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span className="text-white font-semibold">Toll Free: 1800-BNSR-CRIC (24x7)</span>
              </p>
              <p className="flex items-center gap-2 text-pink-300">
                <ShieldCheck className="w-4 h-4 text-pink-400" />
                <span>Women Safety Marshal: +91 98800 24242</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>tickets@bnsrsportscomplex.com</span>
              </p>
              <p className="flex items-center gap-2 text-slate-500">
                <MapPin className="w-4 h-4" />
                <span>Metro Direct Connected - Gate 1 to 8</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 BNSR SPORTS COMPLEX STADIUMS APP. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#terms" className="hover:text-amber-400 transition">Match Admission Terms</a>
            <a href="#refund" className="hover:text-amber-400 transition">Refund Guidelines</a>
            <a href="#security" className="hover:text-amber-400 transition">Stadium Bag Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
