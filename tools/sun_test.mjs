// Tests of src/sun.js against known values. Run: node tools/sun_test.mjs
import { sunPosition, sunTimes, localToUtc, parkZone, localParts, compassWord } from '../src/sun.js';
import { STADIUMS } from '../src/data.js';
import { HISTORY } from '../src/history-data.js';

let fails = 0;
const check = (name, got, want, tol, unit = '') => {
  const ok = Math.abs(got - want) <= tol; if (!ok) fails++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: got ${got.toFixed(3)}${unit}, want ${want}${unit} (tolerance ${tol})`);
};
const hm = (s) => { const [h, m, sec] = s.split(':').map(Number); return h + m / 60 + (sec || 0) / 3600; };

// 1. Solar noon altitude at the June solstice (2026-06-21 08:24 UTC) = 90 - latitude + 23.44 (Baltimore, 39.29 N)
const BAL = { lat: 39.290386, lon: -76.61219 }, NY = 'America/New_York';
check('June solstice noon altitude, Baltimore', sunTimes(6, 21, BAL.lat, BAL.lon, NY).noonAlt, 90 - BAL.lat + 23.44, 0.3, ' deg');   // refraction adds about 0.02
// 2. December solstice: 90 - latitude - 23.44
check('December solstice noon altitude, Baltimore', sunTimes(12, 21, BAL.lat, BAL.lon, NY).noonAlt, 90 - BAL.lat - 23.44, 0.3, ' deg');
// 3. March equinox (2026-03-20 14:46 UTC), equator at the subsolar point time: the sun is overhead within 0.2 deg (lon of the subsolar point at 14:46 UTC is about -40.8)
{ const p = sunPosition(Date.UTC(2026, 2, 20, 14, 46), 0, -40.8); check('March equinox declination', p.dec, 0, 0.05, ' deg'); check('March equinox noon altitude at the equator', sunTimes(3, 20, 0, -40.8, 'Etc/GMT+3').noonAlt, 90, 0.5, ' deg'); }
// 4.-9. Published table (sunrise-sunset.org, Baltimore 39.290386 N, 76.61219 W, EST): Dec 1 2026 rise 7:07:11, set 4:43:41 pm, noon 11:55:33; Dec 21 rise 7:22:38, set 4:46:37 pm, noon 12:04:38
for (const [d, rise, set, noon] of [[1, '7:07:11', '16:43:41', '11:55:33'], [21, '7:22:38', '16:46:37', '12:04:38']]) {
  const t = sunTimes(12, d, BAL.lat, BAL.lon, NY);
  check(`Dec ${d} sunrise (min)`, t.rise * 60, hm(rise) * 60, 1.5, ' min');
  check(`Dec ${d} sunset (min)`, t.set * 60, hm(set) * 60, 1.5, ' min');
  check(`Dec ${d} solar noon (min)`, t.noon * 60, hm(noon) * 60, 1.0, ' min');
  check(`Dec ${d} azimuth at solar noon`, sunPosition(localToUtc(12, d, t.noon, NY), BAL.lat, BAL.lon).az, 180, 0.3, ' deg');
}
// 10. Equinox sunrise azimuth: about 90 deg (east); with refraction and the upper limb a bit north of east
{ const t = sunTimes(3, 20, BAL.lat, BAL.lon, NY); check('March 20 sunrise azimuth', sunPosition(localToUtc(3, 20, t.rise, NY), BAL.lat, BAL.lon).az, 89.2, 0.8, ' deg'); }
// 11. Summer time: July 4, 5:00 pm in Baltimore is 21:00 UTC; Phoenix (no summer time) 5:00 pm is 00:00 UTC next day
check('EDT offset', (localToUtc(7, 4, 17, NY) - Date.UTC(2026, 6, 4, 21)) / 60000, 0, 0, ' min');
check('Arizona offset', (localToUtc(7, 4, 17, 'America/Phoenix') - Date.UTC(2026, 6, 5, 0)) / 60000, 0, 0, ' min');
check('round trip local parts', localParts(localToUtc(11, 1, 1.5, NY), NY).hours, 1.5, 1e-6, ' h');   // the day summer time ends
// default time in Baltimore: July 4 5 pm
{ const p = sunPosition(localToUtc(7, 4, 17, NY), BAL.lat, BAL.lon); console.log(`info: Baltimore July 4 5:00 pm -> az ${p.az.toFixed(1)} (${compassWord(p.az)}), alt ${p.alt.toFixed(1)}`); }

// Zones of all parks; list the ones that used the longitude fallback
const recs = [...STADIUMS.map((s) => ({ id: s.id, ...s })), ...HISTORY.parks.map((p) => ({ ...p, id: 'H-' + p.id }))];
const fb = recs.filter((r) => parkZone(r).fallback), zones = new Map();
for (const r of recs) { const z = parkZone(r).zone; zones.set(z, (zones.get(z) || 0) + 1); }
console.log('zones:', [...zones].map(([z, n]) => `${z} ${n}`).join(', '));
console.log(`parks with the longitude fallback (${fb.length}):`, fb.map((r) => r.id).join(', ') || 'none');
console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);
