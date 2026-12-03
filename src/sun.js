// Sun position and park time zones. Pure functions, no three.js.
// sunPosition: NOAA solar calculator method (Meeus, low precision), with the NOAA refraction correction.
// Accuracy: well under 0.1 degree for the years 1900 to 2100 (tested in tools/sun_test.mjs).
const R = Math.PI / 180;

// utcMs: milliseconds since 1970 (UTC). lat, lon in degrees (east positive). Returns { az, alt } in degrees, az 0 = north, 90 = east.
export function sunPosition(utcMs, lat, lon) {
  const jd = utcMs / 86400000 + 2440587.5, T = (jd - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = Math.sin(M * R) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * R) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * R) * 0.000289;
  const om = 125.04 - 1934.136 * T, lam = L0 + C - 0.00569 - 0.00478 * Math.sin(om * R);
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60, eps = eps0 + 0.00256 * Math.cos(om * R);
  const dec = Math.asin(Math.sin(eps * R) * Math.sin(lam * R));
  const y = Math.tan((eps * R) / 2) ** 2;
  const eqt = 4 / R * (y * Math.sin(2 * L0 * R) - 2 * e * Math.sin(M * R) + 4 * e * y * Math.sin(M * R) * Math.cos(2 * L0 * R) - 0.5 * y * y * Math.sin(4 * L0 * R) - 1.25 * e * e * Math.sin(2 * M * R));
  const minutes = ((utcMs % 86400000) + 86400000) % 86400000 / 60000;
  const tst = (((minutes + eqt + 4 * lon) % 1440) + 1440) % 1440;               // true solar time, minutes
  const ha = (tst / 4 < 0 ? tst / 4 + 180 : tst / 4 - 180) * R;                  // hour angle
  const phi = lat * R;
  const cz = Math.max(-1, Math.min(1, Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(ha)));
  const zen = Math.acos(cz), elev = 90 - zen / R;
  // azimuth from north, clockwise
  let az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) / R + 180;
  az = ((az % 360) + 360) % 360;
  // atmospheric refraction (NOAA)
  let ref = 0;
  if (elev <= 85) {
    const te = Math.tan(elev * R);
    if (elev > 5) ref = 58.1 / te - 0.07 / te ** 3 + 0.000086 / te ** 5;
    else if (elev > -0.575) ref = 1735 + elev * (-518.2 + elev * (103.4 + elev * (-12.79 + elev * 0.711)));
    else ref = -20.772 / te;
    ref /= 3600;
  }
  return { az, alt: elev + ref, geo: elev, dec: dec / R };   // alt: apparent (refraction), geo: geometric
}

// ---- time zones
const US = {
  Alabama: 'America/Chicago', Alaska: 'America/Anchorage', Arizona: 'America/Phoenix', Arkansas: 'America/Chicago', California: 'America/Los_Angeles',
  Colorado: 'America/Denver', Connecticut: 'America/New_York', Delaware: 'America/New_York', 'District of Columbia': 'America/New_York', Florida: 'America/New_York',
  Georgia: 'America/New_York', Hawaii: 'Pacific/Honolulu', Idaho: 'America/Boise', Illinois: 'America/Chicago', Indiana: 'America/Indiana/Indianapolis',
  Iowa: 'America/Chicago', Kansas: 'America/Chicago', Kentucky: 'America/Kentucky/Louisville', Louisiana: 'America/Chicago', Maine: 'America/New_York',
  Maryland: 'America/New_York', Massachusetts: 'America/New_York', Michigan: 'America/Detroit', Minnesota: 'America/Chicago', Mississippi: 'America/Chicago',
  Missouri: 'America/Chicago', Montana: 'America/Denver', Nebraska: 'America/Chicago', Nevada: 'America/Los_Angeles', 'New Hampshire': 'America/New_York',
  'New Jersey': 'America/New_York', 'New Mexico': 'America/Denver', 'New York': 'America/New_York', 'North Carolina': 'America/New_York', 'North Dakota': 'America/Chicago',
  Ohio: 'America/New_York', Oklahoma: 'America/Chicago', Oregon: 'America/Los_Angeles', Pennsylvania: 'America/New_York', 'Rhode Island': 'America/New_York',
  'South Carolina': 'America/New_York', 'South Dakota': 'America/Chicago', Tennessee: 'America/Chicago', Texas: 'America/Chicago', Utah: 'America/Denver',
  Vermont: 'America/New_York', Virginia: 'America/New_York', Washington: 'America/Los_Angeles', 'West Virginia': 'America/New_York', Wisconsin: 'America/Chicago',
  Wyoming: 'America/Denver', 'Puerto Rico': 'America/Puerto_Rico',
};
const CA = {
  Ontario: 'America/Toronto', Quebec: 'America/Toronto', 'British Columbia': 'America/Vancouver', Alberta: 'America/Edmonton', Saskatchewan: 'America/Regina',
  Manitoba: 'America/Winnipeg', 'New Brunswick': 'America/Halifax', 'Nova Scotia': 'America/Halifax', 'Prince Edward Island': 'America/Halifax',
  'Newfoundland and Labrador': 'America/St_Johns', Yukon: 'America/Whitehorse', 'Northwest Territories': 'America/Yellowknife', Nunavut: 'America/Iqaluit',
};
// cities in states that span two zones
const CITY = {
  'Tennessee|Knoxville': 'America/New_York', 'Tennessee|Chattanooga': 'America/New_York', 'Florida|Pensacola': 'America/Chicago',
  'Texas|El Paso': 'America/Denver', 'Indiana|Gary': 'America/Chicago', 'Indiana|Evansville': 'America/Chicago', 'Kentucky|Paducah': 'America/Chicago',
  'Michigan|Ironwood': 'America/Menominee', 'Ontario|Thunder Bay': 'America/Toronto', 'Ontario|Kenora': 'America/Winnipeg',
};
const COUNTRY = { Mexico: 'America/Mexico_City', Japan: 'Asia/Tokyo', 'South Korea': 'Asia/Seoul', 'United Kingdom': 'Europe/London', Australia: 'Australia/Sydney', 'Puerto Rico': 'America/Puerto_Rico', 'Dominican Republic': 'America/Santo_Domingo', Cuba: 'America/Havana' };
const isUS = (c) => !c || /^(USA|US|United States)/i.test(c);
const isCA = (c) => /^canada$/i.test(c || '');

// Returns { zone, fallback }. fallback = true when the zone came from the longitude alone.
export function parkZone(rec) {
  const st = rec.state || '', city = rec.city || '', c = rec.country || '';
  const z = CITY[st + '|' + city] || (isCA(c) ? CA[st] : isUS(c) ? US[st] : null) || COUNTRY[c] || COUNTRY[st];
  if (z) return { zone: z, fallback: false };
  return { zone: lonZone(rec.lon ?? -75, rec.lat), fallback: true };
}
// North American zones by longitude (summer time included through the IANA name); elsewhere a fixed Etc/GMT offset.
function lonZone(lon, lat) {
  if (lat != null && lat > 14 && lon < -50 && lon > -170) {
    if (lon > -67.5) return 'America/Halifax';
    if (lon > -86.5) return 'America/New_York';
    if (lon > -101) return 'America/Chicago';
    if (lon > -114.5) return 'America/Denver';
    if (lon > -130) return 'America/Los_Angeles';
    return 'America/Anchorage';
  }
  const h = Math.round(lon / 15);
  return h === 0 ? 'Etc/GMT' : 'Etc/GMT' + (h > 0 ? '-' : '+') + Math.abs(h);   // Etc signs are inverted
}

// ---- local clock time <-> UTC (Intl.DateTimeFormat, summer time included)
const fmts = new Map();
function fmt(zone) {
  let f = fmts.get(zone);
  if (!f) { f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }); fmts.set(zone, f); }
  return f;
}
// Local wall clock parts of an instant: { year, month, day, hours } (hours decimal).
export function localParts(utcMs, zone) {
  const p = {}; for (const x of fmt(zone).formatToParts(new Date(utcMs))) p[x.type] = +x.value;
  return { year: p.year, month: p.month, day: p.day, hours: (p.hour % 24) + p.minute / 60 + p.second / 3600 };
}
function offsetMs(utcMs, zone) {
  const p = localParts(utcMs, zone), h = Math.floor(p.hours), mf = (p.hours - h) * 60, m = Math.floor(mf + 1e-6), s = Math.round((mf - m) * 60);
  return Date.UTC(p.year, p.month - 1, p.day, h, m, s) - Math.floor(utcMs / 1000) * 1000;
}
export const YEAR = 2026;
// Local clock time at the park -> UTC ms. hours is decimal (19.5 = 7:30 pm). The year is fixed (2026) for every park.
export function localToUtc(month, day, hours, zone, year = YEAR) {
  const wall = Date.UTC(year, month - 1, day) + hours * 3600000;
  let u = wall - offsetMs(wall, zone);
  u = wall - offsetMs(u, zone);                                 // second pass settles summer-time changes
  return u;
}

// Sunrise and sunset (local decimal hours; standard definition: geometric altitude of the centre -0.833) by bisection. null when none.
export function sunTimes(month, day, lat, lon, zone) {
  const alt = (h) => sunPosition(localToUtc(month, day, h, zone), lat, lon).geo + 0.833;
  let noon = 12, best = -99;
  for (let h = 0; h <= 24; h += 0.25) { const a = alt(h); if (a > best) { best = a; noon = h; } }
  for (let step = 0.125; step > 1e-4; step /= 2) { const a = alt(noon - step), b = alt(noon + step); if (a > best && a >= b) { best = a; noon -= step; } else if (b > best) { best = b; noon += step; } }
  const cross = (a, b) => { let fa = alt(a); if ((fa > 0) === (alt(b) > 0)) return null; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, fm = alt(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
  return { rise: cross(Math.max(0, noon - 12), noon), set: cross(noon, Math.min(24, noon + 12)), noon, noonAlt: best - 0.833 };
}

// ---- words
const PTS = ['north', 'north-northeast', 'northeast', 'east-northeast', 'east', 'east-southeast', 'southeast', 'south-southeast', 'south', 'south-southwest', 'southwest', 'west-southwest', 'west', 'west-northwest', 'northwest', 'north-northwest'];
export const compassWord = (az) => PTS[Math.round((((az % 360) + 360) % 360) / 22.5) % 16];
export function clockLabel(hours) {
  let m = Math.round(hours * 60) % 1440; const h = Math.floor(m / 60); m %= 60;
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

// Measured field directions of the 42 detailed parks: compass bearing (degrees) from home plate to center field. cfg.bearing overrides.
export const BEARINGS = {BAL: 31.5, BOS: 44.5, NYY: 75.1, TBR: 44.0, TOR: 345.1, CWS: 129.1, CLE: 0.0, DET: 145.7, KC: 49.2, MIN: 91.5, ATH: 46.0, HOU: 342.0, LAA: 45.0, SEA: 47.6, TEX: 45.0, ATL: 155.9, MIA: 128.2, NYM: 15.6, PHI: 5.5, WSH: 33.6, CHC: 39.8, CIN: 123.5, MIL: 135.0, PIT: 116.6, STL: 62.1, ARI: 0.0, COL: 1.5, LAD: 15.0, SD: 359.0, SF: 89.2, 'H-ebbets-field': 40.0, 'H-polo-grounds': 110.0, 'H-forbes-field': 85.0, 'H-tiger-stadium-detroit': 22.0, 'H-yankee-stadium-1923': 75.0, 'H-crosley-field': 45.0, 'H-shibe-park': 50.0, 'H-comiskey-park': 45.0, 'H-sportsmans-park': 77.0, 'H-griffith-stadium': 75.0, 'H-shea-stadium': 80.0, 'H-astrodome': 90.0};
