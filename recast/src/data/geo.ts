import dots from './dotmap.json';

/** [lon, lat, isoNumericId] grid generated from Natural Earth via world-atlas (scripts/gen-dotmap.mjs). */
export const DOTS = dots as [number, number, string][];

export const GHANA = '288';
export const KUMASI: [number, number] = [-1.62, 6.69];

export interface Evidence { name: string; text: string; cite: number | null; centre: [number, number] }

/** Only countries named in the brief's fact list (and Cameroon, named in the roadmap brief). */
export const EVIDENCE: Record<string, Evidence> = {
  '288': { name: 'Ghana', text: '224 of 293 household pots tested (77%) could leach dangerous lead.', cite: 4, centre: [-1.0, 7.9] },
  '120': { name: 'Cameroon', text: 'Same pot-casting tradition next door. Scrap aluminium pots have been studied here.', cite: null, centre: [12.4, 5.7] },
  '604': { name: 'Peru', text: 'Pure Earth runs projects targeting lead-contaminated cookware.', cite: 13, centre: [-75.0, -9.2] },
  '170': { name: 'Colombia', text: 'Pure Earth runs projects targeting lead-contaminated cookware.', cite: 13, centre: [-73.0, 4.6] },
  '356': { name: 'India', text: 'Pure Earth works on lead in spices and cookware.', cite: 13, centre: [79.0, 22.0] },
  '050': { name: 'Bangladesh', text: 'Taking lead out of turmeric cut blood lead by about 30% on average.', cite: 10, centre: [90.3, 23.7] },
};

export const PHASES = [
  { n: 1, key: 'prove', name: 'Prove it', region: 'Ghana', countries: ['288'], text: 'Kumasi pilot with 3 pot-maker workshops and 50 school kitchens. Prove the cost per kg of lead removed.', cite: [4, 11] },
  { n: 2, key: 'wa', name: 'West Africa', region: 'e.g. Cameroon', countries: ['120'], text: 'Neighbouring countries with the same pot-casting tradition, such as Cameroon, where scrap aluminium pots have been studied.', cite: [5] },
  { n: 3, key: 'latam', name: 'Latin America', region: 'Peru · Colombia', countries: ['604', '170'], text: 'Peru and Colombia, where Pure Earth already targets lead-contaminated cookware.', cite: [13] },
  { n: 4, key: 'sa', name: 'South Asia', region: 'India · Bangladesh', countries: ['356', '050'], text: 'India and Bangladesh. South Asia is home to nearly half of the world\u2019s lead-poisoned children.', cite: [12] },
] as const;

export const DOCUMENTED = Object.keys(EVIDENCE);
