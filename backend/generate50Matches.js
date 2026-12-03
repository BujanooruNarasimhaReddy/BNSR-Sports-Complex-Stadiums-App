import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stadiums = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'stadiums.json'), 'utf-8'));

const banners = [
  '/images/stadiums/stadium-night-arena.jpg',
  '/images/stadiums/stadium-pavilion-classic.jpg',
  '/images/stadiums/stadium-waterfront.jpg',
  '/images/stadiums/stadium-hills-view.jpg'
];

const matchesData = [
  // 1 - Bengaluru
  {
    id: "match-101",
    title: "Royal Challengers Bengaluru vs Chennai Super Kings",
    tournament: "Indian Premier T20 League 2026",
    series: "Southern Derby - Match 28",
    format: "T20",
    date: "2026-11-28",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-1",
    team1: { name: "Royal Challengers Bengaluru", shortName: "RCB", color: "#d90429", badge: "🦁", captain: "Virat Kohli" },
    team2: { name: "Chennai Super Kings", shortName: "CSK", color: "#f59e0b", badge: "🦁", captain: "Ruturaj Gaikwad" },
    pitchReport: "Hard batting track with excellent bounce. Evening dew expected in 2nd innings.",
    status: "Filling Fast",
    badgeText: "High Demand - 85% Sold",
    startingPrice: 800,
    highlight: "Derby of the Year | 65,000 Capacity Crowd Expected"
  },
  // 2 - Kadapa
  {
    id: "match-102",
    title: "Sunrisers Hyderabad vs Chennai Super Kings - Rayalaseema Derby",
    tournament: "Indian Premier T20 League 2026",
    series: "Match 29 - Kadapa Carnival",
    format: "T20",
    date: "2026-11-29",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-kadapa",
    team1: { name: "Sunrisers Hyderabad", shortName: "SRH", color: "#ea580c", badge: "🦅", captain: "Pat Cummins" },
    team2: { name: "Chennai Super Kings", shortName: "CSK", color: "#f59e0b", badge: "🦁", captain: "Ruturaj Gaikwad" },
    pitchReport: "Fast red soil with true carry. 35,000 capacity crowd against Palakonda hills.",
    status: "Filling Fast",
    badgeText: "Kadapa Inaugural Mega Clash",
    startingPrice: 650,
    highlight: "Cummins vs Gaikwad at BNSR YSR Stadium Kadapa"
  },
  // 3 - Pulivendula
  {
    id: "match-103",
    title: "Royal Challengers Bengaluru vs Gujarat Titans",
    tournament: "Indian Premier T20 League 2026",
    series: "Match 30 - Pulivendula Night Spectacular",
    format: "T20",
    date: "2026-12-01",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-pulivendula",
    team1: { name: "Royal Challengers Bengaluru", shortName: "RCB", color: "#d90429", badge: "🦁", captain: "Virat Kohli" },
    team2: { name: "Gujarat Titans", shortName: "GT", color: "#0f172a", badge: "⚡", captain: "Shubman Gill" },
    pitchReport: "Hard clay true batting paradise. Fast outfield with dedicated female-safe zones.",
    status: "Almost Sold Out",
    badgeText: "Pulivendula Super Night",
    startingPrice: 600,
    highlight: "Virat Kohli vs Shubman Gill in Pulivendula Arena"
  },
  // 4 - Vijayawada
  {
    id: "match-104",
    title: "India vs Australia - 2nd T20 International",
    tournament: "Paytm Trophy Bilateral T20 Series",
    series: "Australia Tour of India 2026",
    format: "T20I",
    date: "2026-12-04",
    time: "07:00 PM IST",
    gatesOpen: "04:00 PM IST",
    stadiumId: "stadium-vijayawada",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Suryakumar Yadav" },
    team2: { name: "Australia", shortName: "AUS", color: "#059669", badge: "🇦🇺", captain: "Mitchell Marsh" },
    pitchReport: "52,000 acoustic roar. Amaravati Expressway stadium with true bounce.",
    status: "Almost Sold Out",
    badgeText: "International Blockbuster • 90% Sold",
    startingPrice: 1200,
    highlight: "Surya 360 vs Aussies in Vijayawada Amaravati Stadium"
  },
  // 5 - Visakhapatnam
  {
    id: "match-105",
    title: "India vs West Indies - Waterfront T20 Carnival",
    tournament: "Hero Cup Bilateral T20 Series",
    series: "1st T20 International",
    format: "T20I",
    date: "2026-12-07",
    time: "07:00 PM IST",
    gatesOpen: "04:00 PM IST",
    stadiumId: "stadium-visakhapatnam",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Hardik Pandya" },
    team2: { name: "West Indies", shortName: "WI", color: "#7f1d1d", badge: "🌴", captain: "Rovman Powell" },
    pitchReport: "Ocean breeze aiding swing. Sub-air drainage guarantees unbroken action.",
    status: "Booking Open",
    badgeText: "Vizag Beach Festival Match",
    startingPrice: 900,
    highlight: "Beach Road Fireworks & Russell vs Bumrah Duel"
  },
  // 6 - Tirupati
  {
    id: "match-106",
    title: "Chennai Super Kings vs Mumbai Indians - Balaji Cup",
    tournament: "Indian Premier T20 League 2026",
    series: "Match 33 - Temple City Clash",
    format: "T20",
    date: "2026-12-10",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-tirupati",
    team1: { name: "Chennai Super Kings", shortName: "CSK", color: "#f59e0b", badge: "🦁", captain: "Ruturaj Gaikwad" },
    team2: { name: "Mumbai Indians", shortName: "MI", color: "#0284c7", badge: "⚡", captain: "Hardik Pandya" },
    pitchReport: "Sporting pitch with sacred hills backdrop. Even bounce for pacers and spinners.",
    status: "Almost Sold Out",
    badgeText: "Tirupati Mega Derby • 94% Booked",
    startingPrice: 850,
    highlight: "El Clásico in the Sacred City of Tirupati"
  },
  // 7 - Nandyal
  {
    id: "match-107",
    title: "Gujarat Titans vs Punjab Kings",
    tournament: "Indian Premier T20 League 2026",
    series: "Match 35 - Rayalaseema Thriller",
    format: "T20",
    date: "2026-12-13",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-nandyal",
    team1: { name: "Gujarat Titans", shortName: "GT", color: "#0f172a", badge: "⚡", captain: "Shubman Gill" },
    team2: { name: "Punjab Kings", shortName: "PBKS", color: "#e11d48", badge: "🦁", captain: "Shreyas Iyer" },
    pitchReport: "Spin friendly black clay. High six-hitting ratio at boundary corners.",
    status: "Booking Open",
    badgeText: "Nandyal Grand Opening",
    startingPrice: 550,
    highlight: "Gill vs Shreyas Iyer under High-Beam Solar LEDs"
  },
  // 8 - Kurnool
  {
    id: "match-108",
    title: "Sunrisers Hyderabad vs Rajasthan Royals",
    tournament: "Indian Premier T20 League 2026",
    series: "Match 38 - Tungabhadra Derby",
    format: "T20",
    date: "2026-12-16",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-kurnool",
    team1: { name: "Sunrisers Hyderabad", shortName: "SRH", color: "#ea580c", badge: "🦅", captain: "Pat Cummins" },
    team2: { name: "Rajasthan Royals", shortName: "RR", color: "#ec4899", badge: "👑", captain: "Sanju Samson" },
    pitchReport: "Riverfront breeze assisting reverse swing. 36,000 capacity buzzing stands.",
    status: "Filling Fast",
    badgeText: "Kurnool Riverfront Night",
    startingPrice: 650,
    highlight: "Historic Konda Reddy Buruju Sightline & Head-Jaiswal Duel"
  },
  // 9 - Jammalamadugu
  {
    id: "match-109",
    title: "Kolkata Knight Riders vs Delhi Capitals",
    tournament: "Indian Premier T20 League 2026",
    series: "Match 41 - Gandikota Canyon Clash",
    format: "T20",
    date: "2026-12-19",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-jammalamadugu",
    team1: { name: "Kolkata Knight Riders", shortName: "KKR", color: "#7c3aed", badge: "⚔️", captain: "Rinku Singh" },
    team2: { name: "Delhi Capitals", shortName: "DC", color: "#2563eb", badge: "🐯", captain: "Rishabh Pant" },
    pitchReport: "Fiery red soil with extra pace. Canyon breeze sweeping across the grandstand.",
    status: "Booking Open",
    badgeText: "Gandikota Grand Arena Debut",
    startingPrice: 500,
    highlight: "Rinku Singh vs Rishabh Pant in India's Grand Canyon Stadium"
  },
  // 10 - Bengaluru
  {
    id: "match-110",
    title: "India vs Pakistan - ICC T20 World Cup Super 8",
    tournament: "ICC Men's T20 World Cup 2026",
    series: "Super 8 Epic Blockbuster",
    format: "T20I",
    date: "2026-12-22",
    time: "07:00 PM IST",
    gatesOpen: "03:30 PM IST",
    stadiumId: "stadium-1",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Rohit Sharma" },
    team2: { name: "Pakistan", shortName: "PAK", color: "#047857", badge: "🇵🇰", captain: "Babar Azam" },
    pitchReport: "True bounce batting paradise. Electrifying 65,000 capacity crowd guaranteed.",
    status: "Almost Sold Out",
    badgeText: "Greatest Rivalry - 98% Sold",
    startingPrice: 1500,
    highlight: "The Ultimate Cricket Rivalry Under 360° Floodlights"
  },
  // 11 - Kadapa
  {
    id: "match-111",
    title: "India vs Sri Lanka - 1st ODI Day/Night",
    tournament: "Paytm Bilateral Trophy 2026",
    series: "Sri Lanka Tour of India",
    format: "ODI",
    date: "2026-12-25",
    time: "01:30 PM IST",
    gatesOpen: "10:30 AM IST",
    stadiumId: "stadium-kadapa",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "KL Rahul" },
    team2: { name: "Sri Lanka", shortName: "SL", color: "#1e3a8a", badge: "🦁", captain: "Charith Asalanka" },
    pitchReport: "Excellent 50-over pitch. Kadapa hills provide cool evening weather.",
    status: "Booking Open",
    badgeText: "Christmas Day Special in Kadapa",
    startingPrice: 700,
    highlight: "50-Overs Feast at BNSR YSR International Stadium"
  },
  // 12 - Pulivendula
  {
    id: "match-112",
    title: "Royal Challengers Bengaluru (W) vs UP Warriorz (W)",
    tournament: "Women's Premier Cricket League 2026",
    series: "WPL Pulivendula Festival",
    format: "T20",
    date: "2026-12-28",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-pulivendula",
    team1: { name: "Royal Challengers Bengaluru (W)", shortName: "RCBW", color: "#be123c", badge: "🦁", captain: "Smriti Mandhana" },
    team2: { name: "UP Warriorz (W)", shortName: "UPW", color: "#eab308", badge: "⚔️", captain: "Alyssa Healy" },
    pitchReport: "Fast outfield, family safe zones, free admission for young girl spectators.",
    status: "Filling Fast",
    badgeText: "WPL in Pulivendula • Women Safe Stand",
    startingPrice: 400,
    highlight: "Smriti Mandhana Grace & Healy Fireworks in Pulivendula"
  },
  // 13 - Vijayawada
  {
    id: "match-113",
    title: "Kolkata Knight Riders vs Chennai Super Kings",
    tournament: "Indian Premier T20 League 2027",
    series: "Amaravati New Year Spectacular",
    format: "T20",
    date: "2027-01-01",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-vijayawada",
    team1: { name: "Kolkata Knight Riders", shortName: "KKR", color: "#7c3aed", badge: "⚔️", captain: "Shreyas Iyer" },
    team2: { name: "Chennai Super Kings", shortName: "CSK", color: "#f59e0b", badge: "🦁", captain: "Ruturaj Gaikwad" },
    pitchReport: "Batting paradise with fast outfield. 52,000 capacity crowd New Year carnival.",
    status: "Almost Sold Out",
    badgeText: "New Year 2027 Opener",
    startingPrice: 800,
    highlight: "Champions Rivalry under Amaravati Smart Floodlights"
  },
  // 14 - Visakhapatnam
  {
    id: "match-114",
    title: "India vs England - 3rd Test Match Day 1-5",
    tournament: "ICC World Test Championship 2025-27",
    series: "Anthony de Mello Trophy",
    format: "Test",
    date: "2027-01-05",
    time: "09:30 AM IST",
    gatesOpen: "07:30 AM IST",
    stadiumId: "stadium-visakhapatnam",
    team1: { name: "India", shortName: "IND", color: "#1e40af", badge: "🇮🇳", captain: "Rohit Sharma" },
    team2: { name: "England", shortName: "ENG", color: "#dc2626", badge: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", captain: "Ben Stokes" },
    pitchReport: "Beach Road coastal turf with good spin from Day 3. Bazball test in Vizag.",
    status: "Booking Open",
    badgeText: "World Test Championship Vizag",
    startingPrice: 500,
    highlight: "Rohit & Bumrah vs Stokes & Root on the Coastal Strip"
  },
  // 15 - Tirupati
  {
    id: "match-115",
    title: "India vs New Zealand - 1st ODI Day/Night",
    tournament: "Paytm Bilateral Trophy 2027",
    series: "Balaji Cup 1st ODI",
    format: "ODI",
    date: "2027-01-09",
    time: "01:30 PM IST",
    gatesOpen: "10:30 AM IST",
    stadiumId: "stadium-tirupati",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Rohit Sharma" },
    team2: { name: "New Zealand", shortName: "NZ", color: "#000000", badge: "🇳🇿", captain: "Kane Williamson" },
    pitchReport: "High-scoring wicket, evening dew assists batters.",
    status: "Filling Fast",
    badgeText: "Temple City ODI Carnival",
    startingPrice: 950,
    highlight: "World Cup Semi-Final Re-match in Sacred Tirupati"
  },
  // 16 - Nandyal
  {
    id: "match-116",
    title: "Lucknow Super Giants vs Delhi Capitals",
    tournament: "Indian Premier T20 League 2027",
    series: "Match 12 - Rayalaseema Night",
    format: "T20",
    date: "2027-01-13",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-nandyal",
    team1: { name: "Lucknow Super Giants", shortName: "LSG", color: "#0284c7", badge: "🦅", captain: "Nicholas Pooran" },
    team2: { name: "Delhi Capitals", shortName: "DC", color: "#2563eb", badge: "🐯", captain: "Rishabh Pant" },
    pitchReport: "Even contest. Sixes fly into the close-proximity boundary bleachers.",
    status: "Booking Open",
    badgeText: "Makar Sankranti Eve",
    startingPrice: 550,
    highlight: "Pooran vs Pant - Explosive Left-Handers Battle"
  },
  // 17 - Kurnool
  {
    id: "match-117",
    title: "India vs Bangladesh - Tungabhadra Cup ODI",
    tournament: "Bilateral Series 2027",
    series: "1st One Day International",
    format: "ODI",
    date: "2027-01-17",
    time: "01:30 PM IST",
    gatesOpen: "10:30 AM IST",
    stadiumId: "stadium-kurnool",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Suryakumar Yadav" },
    team2: { name: "Bangladesh", shortName: "BAN", color: "#047857", badge: "🇧🇩", captain: "Najmul Shanto" },
    pitchReport: "Riverfront venue, true bounce, pleasant January weather.",
    status: "Booking Open",
    badgeText: "Kurnool International ODI",
    startingPrice: 700,
    highlight: "Tungabhadra Riverfront International Day/Night Thriller"
  },
  // 18 - Jammalamadugu
  {
    id: "match-118",
    title: "Sunrisers Hyderabad vs Royal Challengers Bengaluru",
    tournament: "Indian Premier T20 League 2027",
    series: "Match 16 - Gandikota Roar",
    format: "T20",
    date: "2027-01-21",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-jammalamadugu",
    team1: { name: "Sunrisers Hyderabad", shortName: "SRH", color: "#ea580c", badge: "🦅", captain: "Pat Cummins" },
    team2: { name: "Royal Challengers Bengaluru", shortName: "RCB", color: "#d90429", badge: "🦁", captain: "Virat Kohli" },
    pitchReport: "Fiery red soil with canyon winds. Huge boundaries and massive sixes.",
    status: "Almost Sold Out",
    badgeText: "Gandikota Grand Spectacle • 96% Sold",
    startingPrice: 650,
    highlight: "Kohli in Jammalamadugu Gandikota Grand Arena"
  },
  // 19 - Hyderabad
  {
    id: "match-119",
    title: "Mumbai Indians vs Kolkata Knight Riders",
    tournament: "Indian Premier T20 League 2027",
    series: "League Stage - Match 19",
    format: "T20",
    date: "2027-01-24",
    time: "07:30 PM IST",
    gatesOpen: "04:30 PM IST",
    stadiumId: "stadium-2",
    team1: { name: "Mumbai Indians", shortName: "MI", color: "#0284c7", badge: "⚡", captain: "Hardik Pandya" },
    team2: { name: "Kolkata Knight Riders", shortName: "KKR", color: "#7c3aed", badge: "⚔️", captain: "Shreyas Iyer" },
    pitchReport: "Sporting surface with true bounce. 48,000 capacity roars.",
    status: "Filling Fast",
    badgeText: "Republic Day Weekend Special",
    startingPrice: 750,
    highlight: "Hardik vs Shreyas Iyer under Jubilee Enclave lights"
  },
  // 20 - Mumbai
  {
    id: "match-120",
    title: "India vs South Africa - 1st ODI Day/Night",
    tournament: "Freedom Trophy Bilateral ODI Series 2027",
    series: "Republic Day ODI Classic",
    format: "ODI",
    date: "2027-01-26",
    time: "01:30 PM IST",
    gatesOpen: "10:30 AM IST",
    stadiumId: "stadium-3",
    team1: { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Rohit Sharma" },
    team2: { name: "South Africa", shortName: "SA", color: "#15803d", badge: "🇿🇦", captain: "Temba Bavuma" },
    pitchReport: "Marine Drive breeze aiding swing under lights. 100 overs of classic action.",
    status: "Filling Fast",
    badgeText: "Republic Day ODI Special",
    startingPrice: 900,
    highlight: "Bumrah vs Rabada Waterfront Showdown"
  }
];

// Generate remaining matches (21 to 50) programmatically across all stadiums
const teamPool = [
  { name: "Royal Challengers Bengaluru", shortName: "RCB", color: "#d90429", badge: "🦁", captain: "Virat Kohli" },
  { name: "Chennai Super Kings", shortName: "CSK", color: "#f59e0b", badge: "🦁", captain: "Ruturaj Gaikwad" },
  { name: "Mumbai Indians", shortName: "MI", color: "#0284c7", badge: "⚡", captain: "Hardik Pandya" },
  { name: "Kolkata Knight Riders", shortName: "KKR", color: "#7c3aed", badge: "⚔️", captain: "Shreyas Iyer" },
  { name: "Sunrisers Hyderabad", shortName: "SRH", color: "#ea580c", badge: "🦅", captain: "Pat Cummins" },
  { name: "Gujarat Titans", shortName: "GT", color: "#0f172a", badge: "⚡", captain: "Shubman Gill" },
  { name: "Rajasthan Royals", shortName: "RR", color: "#ec4899", badge: "👑", captain: "Sanju Samson" },
  { name: "Delhi Capitals", shortName: "DC", color: "#2563eb", badge: "🐯", captain: "Rishabh Pant" },
  { name: "Lucknow Super Giants", shortName: "LSG", color: "#0284c7", badge: "🦅", captain: "Nicholas Pooran" },
  { name: "Punjab Kings", shortName: "PBKS", color: "#e11d48", badge: "🦁", captain: "Arshdeep Singh" },
  { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Rohit Sharma" },
  { name: "Australia", shortName: "AUS", color: "#059669", badge: "🇦🇺", captain: "Pat Cummins" },
  { name: "England", shortName: "ENG", color: "#dc2626", badge: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", captain: "Ben Stokes" },
  { name: "New Zealand", shortName: "NZ", color: "#000000", badge: "🇳🇿", captain: "Kane Williamson" },
  { name: "South Africa", shortName: "SA", color: "#15803d", badge: "🇿🇦", captain: "Heinrich Klaasen" },
  { name: "Pakistan", shortName: "PAK", color: "#047857", badge: "🇵🇰", captain: "Babar Azam" },
  { name: "West Indies", shortName: "WI", color: "#7f1d1d", badge: "🌴", captain: "Andre Russell" },
  { name: "Royal Challengers Bengaluru (W)", shortName: "RCBW", color: "#be123c", badge: "🦁", captain: "Smriti Mandhana" },
  { name: "Mumbai Indians (W)", shortName: "MIW", color: "#0369a1", badge: "⚡", captain: "Harmanpreet Kaur" },
  { name: "Delhi Capitals (W)", shortName: "DCW", color: "#1d4ed8", badge: "🐯", captain: "Meg Lanning" }
];

const formats = ['T20', 'T20I', 'ODI', 'Test'];

for (let i = 21; i <= 50; i++) {
  const stadium = stadiums[(i - 1) % stadiums.length];
  const t1Idx = (i * 3) % teamPool.length;
  let t2Idx = (i * 7 + 1) % teamPool.length;
  if (t1Idx === t2Idx) t2Idx = (t2Idx + 1) % teamPool.length;

  const t1 = teamPool[t1Idx];
  const t2 = teamPool[t2Idx];
  const fmt = i === 31 || i === 40 ? 'Test' : (i % 4 === 0 ? 'ODI' : (i % 3 === 0 ? 'T20I' : 'T20'));
  
  const day = 1 + ((i * 3) % 27);
  const month = i < 35 ? '02' : (i < 45 ? '03' : '04');
  const dateStr = `2027-${month}-${day.toString().padStart(2, '0')}`;

  const timeStr = fmt === 'Test' ? '09:30 AM IST' : (fmt === 'ODI' ? '01:30 PM IST' : '07:30 PM IST');
  const gatesOpenStr = fmt === 'Test' ? '07:30 AM IST' : (fmt === 'ODI' ? '10:30 AM IST' : '04:30 PM IST');

  let title = `${t1.name} vs ${t2.name}`;
  if (i === 50) {
    title = `Indian Premier T20 League 2027 - Grand Championship Final`;
  }

  matchesData.push({
    id: `match-${100 + i}`,
    title,
    tournament: fmt === 'Test' ? 'ICC World Test Championship' : (fmt === 'ODI' ? 'ICC Champions Trophy 2027' : 'Indian Premier T20 League 2027'),
    series: `Round ${i} - ${stadium.city.split(',')[0]} Showcase`,
    format: fmt,
    date: dateStr,
    time: timeStr,
    gatesOpen: gatesOpenStr,
    stadiumId: stadium.id,
    team1: t1,
    team2: t2,
    pitchReport: `${stadium.pitchType}. High energy spectator atmosphere in ${stadium.name}.`,
    status: i % 3 === 0 ? 'Filling Fast' : 'Booking Open',
    badgeText: i === 50 ? 'THE GRAND FINAL • 98% Booked' : `${stadium.city.split(',')[0]} Special Match`,
    startingPrice: fmt === 'Test' ? 500 : (fmt === 'ODI' ? 800 : (i === 50 ? 1800 : 650)),
    highlight: `Blockbuster Cricket at ${stadium.name}, ${stadium.city.split(',')[0]}`
  });
}

const formattedMatches = matchesData.map((m, index) => {
  const stadium = stadiums.find(s => s.id === m.stadiumId) || stadiums[0];
  const banner = banners[index % banners.length];
  return {
    id: m.id,
    title: m.title,
    tournament: m.tournament,
    series: m.series,
    format: m.format,
    date: m.date,
    time: m.time,
    gatesOpen: m.gatesOpen,
    stadiumId: stadium.id,
    stadiumName: stadium.name,
    city: stadium.city,
    teams: {
      team1: m.team1,
      team2: m.team2
    },
    pitchReport: m.pitchReport,
    status: m.status,
    badgeText: m.badgeText,
    startingPrice: m.startingPrice,
    highlight: m.highlight,
    banner
  };
});

const targetPath = path.join(__dirname, 'data', 'matches.json');
fs.writeFileSync(targetPath, JSON.stringify(formattedMatches, null, 2), 'utf-8');
console.log(`✅ Successfully updated ${formattedMatches.length} matches across all ${stadiums.length} stadiums in ${targetPath}`);
