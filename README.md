# 🏏 BNSR SPORTS COMPLEX STADIUMS APP
### Next-Gen Cricket Ticket Booking & Stadium Experience Web Application

A full-stack, mobile, tablet, laptop, and desktop compatible Cricket Match Ticket Reservation application built with **React.js + Vite** frontend and **Node.js + Express** REST API backend.

---

## 🌟 Key Features

1. **🏟️ BNSR Sports Complex Stadiums Exploration**:
   - **BNSR Grand Arena (Bengaluru)** – 65,000 Capacity, Batting Pitch, World-Class 360° LED Floodlights.
   - **BNSR International Cricket Ground (Hyderabad)** – 48,000 Capacity, Sporting Bounce, Historic Pavilion.
   - **BNSR Premier Turf Ground (Mumbai)** – 38,000 Capacity, Waterfront Sea Breeze, Spin Friendly.

2. **🎟️ Interactive Stadium Seat Map & Comfort Selection**:
   - **Stadium Pitch Visualizer**: Realistic 22-yard turf, wickets, boundary cushions, and sightscreens.
   - **Stands & Tiers**:
     - *BNSR Platinum Pavilion* (Luxury 38" Recliner + 5-Star Buffet & Lounge).
     - *East Stand (Female & Family Safe Zone)* (Monitored by dedicated female security marshals, exclusive clean restrooms, pram storage).
     - *Corporate Grand Enclave* (Private hospitality suite with butler & TV monitors).
     - *South Boundary Rope Tier* (Boundary-level thrill near dugouts).
     - *West Stand Upper Deck* (Panoramic tactical view).
     - *North Roaring Fan Terrace* (Live brass band & cheering flags).
   - **Male & Female Seat Badges & Comfort Tags**:
     - Real-time distinction between booked Male (blue) and Female (purple-pink) spectators.
     - Dedicated Women-Safe pink seats.
     - Seat tooltips with legroom rating, comfort level, and pricing.
     - Spectator details per seat: Ticket holder name, gender (Male / Female / Child), and age.

3. **🍿 Movie-Style Match Day Inclusions & Add-Ons**:
   - **Stadium Snacks & Beverages**: Jumbo Caramel Popcorn combos, Dum Biryani boxes, Samosa Duo & Cutting Chai flasks.
   - **Official Cricket Merchandise**: BNSR dry-fit match jersey, embroidered cap, cheering flags, LED foam sticks.
   - **Vehicle Parking Passes**: VIP covered 4-wheeler parking (Gate 3), two-wheeler bays.
   - **Special Experiences**: Ultra-low latency FM live match commentary radio headsets.

4. **📱 Dynamic UPI QR Scanner & Payment Gateway**:
   - **Live Dynamic UPI QR Code Scanner**: Generates scannable QR codes with NPCI URI scheme, 5-minute live countdown timer, and one-click payment simulation.
   - **Debit & Credit Cards**: 3D card visualizer with real-time formatting.
   - **Net Banking**: HDFC, SBI, ICICI, Axis, PNB, Kotak.
   - **Digital Wallets**: Paytm, PhonePe, Amazon Pay.
   - **Promo Vouchers**: `BNSR50` (₹50 discount) and `CRICKET10` (10% off).

5. **🎫 Official Digital Match Pass (E-Ticket)**:
   - Holographic stadium pass with Turnstile Barcode & Scannable QR code.
   - PNR, Match Date, Time, Gates Opening time, Gate Number, Bay, Row, Seat Numbers, and Spectator List.
   - Download / Print Pass for physical entry.

6. **🔄 Ticket Management, Cancellation & Future Modifications**:
   - **Instant Cancellation & Refund**:
     - > 24 hours prior to match: 90% instant refund.
     - 12 – 24 hours: 75% refund.
     - < 12 hours: 50% refund.
     - Immediate seat release back to stadium inventory.
   - **Latest & Future Modifications**:
     - Modify spectator names and genders without cancelling tickets.
     - Upgrade or add food combos and parking passes.
     - Timestamped modification audit logs.

7. **🔐 Pre-Login Authentication & Safety Pages**:
   - **Sign In Page**: Sports stadium styled card with demo quick-fill (`demo@bnsr.com` / `password123`).
   - **Register Spectator Page**: Full name, email, phone, gender selection, favorite team, password strength check.
   - **Forgot Password Page**: 2-step verification with instant simulated 6-digit OTP code and password update.
   - **Guest Browsing**: Explore matches, stadium pitches, and seat maps before signing in.

8. **📱 Responsive Across All Devices**:
   - Mobile phones, tablets, laptops, and ultra-wide desktops.

---

## 📁 Project Structure

```
BNSR SPORTS COMPLEX STADIUMS APP/
├── package.json
├── README.md
├── backend/
│   ├── package.json
│   ├── server.js                  # Express backend on port 5000
│   ├── dataHelper.js              # JSON file read/write helper
│   ├── data/
│   │   ├── stadiums.json          # Stadium specifications & metro info
│   │   ├── matches.json           # Fixtures, squads & pitch reports
│   │   ├── stands.json            # Pavilion, East Female Stand, etc.
│   │   ├── addons.json            # Popcorn, food, jerseys, parking
│   │   ├── users.json             # Hashed credentials & profiles
│   │   └── bookings.json          # Confirmed tickets, PNRs & QR passes
│   └── routes/
│       ├── auth.js                # Login, Register, Forgot Password
│       ├── matches.js             # Fixtures & add-ons
│       ├── stadiums.js            # Stadium complex details
│       ├── seats.js               # Interactive seat grid with gender flags
│       ├── payments.js            # Dynamic UPI QR generator & verification
│       └── bookings.js            # Bookings, cancellation & modifications
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── context/
        │   ├── AuthContext.jsx
        │   └── BookingContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── HeroBanner.jsx
        │   ├── MatchList.jsx
        │   ├── MatchDetails.jsx
        │   ├── StadiumSeatSelection.jsx
        │   ├── AddonsSelection.jsx
        │   ├── CheckoutPayment.jsx
        │   └── TicketPassModal.jsx
        └── pages/
            ├── SignInPage.jsx
            ├── RegisterPage.jsx
            ├── ForgotPasswordPage.jsx
            ├── MyBookingsPage.jsx
            └── StadiumsExplorePage.jsx
```

---

## 🚀 How to Run the Application

### 1. Start the Backend API (Port 5000)
```bash
cd "/home/narasimharb/.gemini/antigravity/scratch/BNSR SPORTS COMPLEX STADIUMS APP/backend"
npm start
```
*Runs on `http://localhost:5000`*

### 2. Start the Frontend (Port 5173)
```bash
cd "/home/narasimharb/.gemini/antigravity/scratch/BNSR SPORTS COMPLEX STADIUMS APP/frontend"
npm run dev
```
*Open `http://localhost:5173` in your browser.*

### 3. Demo Credentials
- **Email:** `demo@bnsr.com`
- **Password:** `password123`
*(Or use the 1-click "Auto-Fill" button on the Sign In page)*
