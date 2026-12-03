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

// Complete rosters of teams across formats
const iplTeams = [
  { name: "Royal Challengers Bengaluru", shortName: "RCB", color: "#d90429", badge: "🦁", captain: "Virat Kohli" },
  { name: "Chennai Super Kings", shortName: "CSK", color: "#f59e0b", badge: "🦁", captain: "Ruturaj Gaikwad" },
  { name: "Mumbai Indians", shortName: "MI", color: "#0284c7", badge: "⚡", captain: "Hardik Pandya" },
  { name: "Kolkata Knight Riders", shortName: "KKR", color: "#7c3aed", badge: "⚔️", captain: "Shreyas Iyer" },
  { name: "Sunrisers Hyderabad", shortName: "SRH", color: "#ea580c", badge: "🦅", captain: "Pat Cummins" },
  { name: "Gujarat Titans", shortName: "GT", color: "#0f172a", badge: "⚡", captain: "Shubman Gill" },
  { name: "Rajasthan Royals", shortName: "RR", color: "#ec4899", badge: "👑", captain: "Sanju Samson" },
  { name: "Delhi Capitals", shortName: "DC", color: "#2563eb", badge: "🐯", captain: "Rishabh Pant" },
  { name: "Lucknow Super Giants", shortName: "LSG", color: "#0284c7", badge: "🦅", captain: "Nicholas Pooran" },
  { name: "Punjab Kings", shortName: "PBKS", color: "#e11d48", badge: "🦁", captain: "Arshdeep Singh" }
];

const internationalTeams = [
  { name: "India", shortName: "IND", color: "#1d4ed8", badge: "🇮🇳", captain: "Rohit Sharma" },
  { name: "Australia", shortName: "AUS", color: "#059669", badge: "🇦🇺", captain: "Pat Cummins" },
  { name: "England", shortName: "ENG", color: "#dc2626", badge: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", captain: "Jos Buttler" },
  { name: "South Africa", shortName: "SA", color: "#15803d", badge: "🇿🇦", captain: "Temba Bavuma" },
  { name: "New Zealand", shortName: "NZ", color: "#000000", badge: "🇳🇿", captain: "Kane Williamson" },
  { name: "Pakistan", shortName: "PAK", color: "#047857", badge: "🇵🇰", captain: "Babar Azam" },
  { name: "West Indies", shortName: "WI", color: "#7f1d1d", badge: "🌴", captain: "Rovman Powell" },
  { name: "Sri Lanka", shortName: "SL", color: "#1e3a8a", badge: "🦁", captain: "Charith Asalanka" },
  { name: "Afghanistan", shortName: "AFG", color: "#2563eb", badge: "🇦🇫", captain: "Rashid Khan" },
  { name: "Bangladesh", shortName: "BAN", color: "#047857", badge: "🇧🇩", captain: "Najmul Shanto" }
];

const wplTeams = [
  { name: "Royal Challengers Bengaluru (W)", shortName: "RCBW", color: "#be123c", badge: "🦁", captain: "Smriti Mandhana" },
  { name: "Mumbai Indians (W)", shortName: "MIW", color: "#0369a1", badge: "⚡", captain: "Harmanpreet Kaur" },
  { name: "Delhi Capitals (W)", shortName: "DCW", color: "#1d4ed8", badge: "🐯", captain: "Meg Lanning" },
  { name: "UP Warriorz (W)", shortName: "UPW", color: "#eab308", badge: "⚔️", captain: "Alyssa Healy" },
  { name: "Gujarat Giants (W)", shortName: "GGW", color: "#ea580c", badge: "🦁", captain: "Ashleigh Gardner" },
  { name: "India Women", shortName: "INDW", color: "#1d4ed8", badge: "🇮🇳", captain: "Harmanpreet Kaur" },
  { name: "Australia Women", shortName: "AUSW", color: "#059669", badge: "🇦🇺", captain: "Alyssa Healy" },
  { name: "England Women", shortName: "ENGW", color: "#dc2626", badge: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", captain: "Heather Knight" }
];

const matchFormats = ['T20', 'T20I', 'ODI', 'Test'];
const statuses = ['Booking Open', 'Filling Fast', 'Few Seats Left', 'Selling Fast', 'Almost Sold Out'];

// Build 200 Matches
const generatedMatches = [];
let currentDate = new Date('2026-11-28');

for (let i = 1; i <= 200; i++) {
  const matchId = `match-${100 + i}`;
  const stadium = stadiums[(i - 1) % stadiums.length];
  const banner = banners[(i - 1) % banners.length];

  // Distribute format:
  // 55% T20 League, 20% T20I, 15% ODI, 10% Test
  let format = 'T20';
  let tournament = 'Indian Premier T20 League 2027';
  let series = `Match ${i} - ${stadium.city.split(',')[0]} Spectacular`;
  let team1, team2;

  if (i % 15 === 0 || i % 25 === 0) {
    // Test Match
    format = 'Test';
    tournament = 'ICC World Test Championship 2025-27';
    series = `WTC Special 5-Day Test Match - Day 1-5`;
    const t1Idx = (i * 2) % internationalTeams.length;
    let t2Idx = (i * 5 + 1) % internationalTeams.length;
    if (t1Idx === t2Idx) t2Idx = (t2Idx + 1) % internationalTeams.length;
    team1 = internationalTeams[t1Idx];
    team2 = internationalTeams[t2Idx];
  } else if (i % 7 === 0) {
    // WPL Women's Match
    format = 'T20';
    tournament = "Women's Premier Cricket League 2027";
    series = `WPL Match ${i} • Women & Family Priority Bay`;
    const t1Idx = (i * 3) % wplTeams.length;
    let t2Idx = (i * 7 + 1) % wplTeams.length;
    if (t1Idx === t2Idx) t2Idx = (t2Idx + 1) % wplTeams.length;
    team1 = wplTeams[t1Idx];
    team2 = wplTeams[t2Idx];
  } else if (i % 5 === 0) {
    // ODI Match
    format = 'ODI';
    tournament = 'ICC Champions Trophy 2027';
    series = `ICC Champions Trophy 50-Overs Classic`;
    const t1Idx = (i * 3) % internationalTeams.length;
    let t2Idx = (i * 4 + 1) % internationalTeams.length;
    if (t1Idx === t2Idx) t2Idx = (t2Idx + 1) % internationalTeams.length;
    team1 = internationalTeams[t1Idx];
    team2 = internationalTeams[t2Idx];
  } else if (i % 3 === 0) {
    // T20 International
    format = 'T20I';
    tournament = "ICC Men's T20 World Cup 2026";
    series = `T20 World Cup Super Clash`;
    const t1Idx = (i * 2) % internationalTeams.length;
    let t2Idx = (i * 6 + 1) % internationalTeams.length;
    if (t1Idx === t2Idx) t2Idx = (t2Idx + 1) % internationalTeams.length;
    team1 = internationalTeams[t1Idx];
    team2 = internationalTeams[t2Idx];
  } else {
    // IPL League Match
    format = 'T20';
    tournament = 'Indian Premier T20 League 2027';
    series = `League Stage - Match ${i}`;
    const t1Idx = (i * 3) % iplTeams.length;
    let t2Idx = (i * 7 + 2) % iplTeams.length;
    if (t1Idx === t2Idx) t2Idx = (t2Idx + 1) % iplTeams.length;
    team1 = iplTeams[t1Idx];
    team2 = iplTeams[t2Idx];
  }

  // Date computation
  if (i > 1) {
    // Add 1 to 3 days
    currentDate.setDate(currentDate.getDate() + (format === 'Test' ? 5 : (i % 2 === 0 ? 1 : 2)));
  }

  const dateStr = currentDate.toISOString().split('T')[0];

  // Match Times
  let timeStr = '07:30 PM IST';
  let gatesOpenStr = '04:30 PM IST';
  if (format === 'Test') {
    timeStr = '09:30 AM IST';
    gatesOpenStr = '07:30 AM IST';
  } else if (format === 'ODI') {
    timeStr = '01:30 PM IST';
    gatesOpenStr = '10:30 AM IST';
  } else if (i % 4 === 0) {
    timeStr = '03:30 PM IST';
    gatesOpenStr = '01:00 PM IST';
  }

  // Prices
  let startingPrice = 650;
  if (format === 'Test') startingPrice = 500;
  else if (format === 'ODI') startingPrice = 850;
  else if (format === 'T20I') startingPrice = 1100;
  else if (tournament.includes("Women")) startingPrice = 450;
  
  if (i === 200) {
    startingPrice = 2000;
  }

  // Special match titles
  let title = `${team1.name} vs ${team2.name}`;
  let highlight = `High Voltage Clash: ${team1.captain} vs ${team2.captain} at ${stadium.name}`;

  if (i === 1) {
    title = "Royal Challengers Bengaluru vs Chennai Super Kings";
    highlight = "Derby of the Year | 65,000 Capacity Crowd Expected";
  } else if (i === 2) {
    title = "India vs Pakistan - ICC T20 World Cup Super 8";
    highlight = "The Biggest Cricket Rivalry On The Planet Under Lights";
  } else if (i === 200) {
    title = "Indian Premier T20 League 2027 - Mega Grand Championship Final";
    highlight = "Grand Season Finale, Closing Ceremony Fireworks & Trophy Presentation";
    series = "The Grand Championship Final";
  }

  const status = statuses[i % statuses.length];
  let badgeText = `${stadium.city.split(',')[0]} Special`;
  if (i === 200) badgeText = "THE GRAND FINAL • 98% Booked";
  else if (status === 'Almost Sold Out') badgeText = "High Demand • 90%+ Sold";
  else if (tournament.includes("Women")) badgeText = "Women & Family Priority Stand";
  else if (format === 'Test') badgeText = "WTC 5-Day Season Pass Available";

  generatedMatches.push({
    id: matchId,
    title,
    tournament,
    series,
    format,
    date: dateStr,
    time: timeStr,
    gatesOpen: gatesOpenStr,
    stadiumId: stadium.id,
    stadiumName: stadium.name,
    city: stadium.city,
    teams: {
      team1,
      team2
    },
    pitchReport: `${stadium.pitchType}. Outstanding playing conditions at ${stadium.name}.`,
    status,
    badgeText,
    startingPrice,
    highlight,
    banner
  });
}

const targetPath = path.join(__dirname, 'data', 'matches.json');
fs.writeFileSync(targetPath, JSON.stringify(generatedMatches, null, 2), 'utf-8');
console.log(`✅ Successfully generated ${generatedMatches.length} matches across all formats and 11 stadiums in ${targetPath}`);
