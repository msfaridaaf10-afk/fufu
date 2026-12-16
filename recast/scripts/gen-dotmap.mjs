// Builds a dot-matrix world (lat/lon grid) tagged with ISO numeric country ids.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains, geoBounds } from 'd3-geo';
const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-110m.json', import.meta.url)));
const fc = feature(topo, topo.objects.countries);
const shapes = fc.features.map(f => ({ id: String(f.id ?? ''), f, b: geoBounds(f) }));
const STEP = 2.2; // degrees
const out = [];
for (let lat = 80; lat >= -58; lat -= STEP) {
  const lonStep = STEP / Math.max(0.35, Math.cos(lat * Math.PI / 180));
  for (let lon = -180; lon < 180; lon += lonStep) {
    for (const s of shapes) {
      const [[x0, y0], [x1, y1]] = s.b;
      if (lat < y0 || lat > y1) continue;
      if (x0 <= x1 && (lon < x0 || lon > x1)) continue;
      if (geoContains(s.f, [lon, lat])) { out.push([+lon.toFixed(2), +lat.toFixed(2), s.id]); break; }
    }
  }
}
// make sure small focus countries get at least one dot
const must = { '288': [-1.62, 6.69] /* Kumasi */, '050': [90.4, 23.8], '120': [12.3, 5.7] };
for (const [id, p] of Object.entries(must)) if (!out.some(d => d[2] === id)) out.push([...p, id]);
writeFileSync(new URL('../src/data/dotmap.json', import.meta.url), JSON.stringify(out));
console.log('dots', out.length, 'ghana', out.filter(d=>d[2]==='288').length);
