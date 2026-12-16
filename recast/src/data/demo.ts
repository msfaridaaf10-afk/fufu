/** DEMO DATA. Sample certificates for illustration only, not real tests. */
export interface Cert {
  code: string;
  maker: string;
  area: string;
  batch: string;
  testDate: string;
  potType: string;
  xrfPb: string;
  tester: string;
}

export const CERTS: Cert[] = [
  { code: 'RC-24-0001', maker: 'Sample Workshop A', area: 'Suame, Kumasi', batch: 'B-0107', testDate: '12 Mar 2027', potType: 'Aluminium cooking pot, 28 cm', xrfPb: 'Not detected (sample)', tester: 'RECAST Exchange, Stall 01 (demo)' },
  { code: 'RC-24-0002', maker: 'Sample Workshop B', area: 'Suame, Kumasi', batch: 'B-0112', testDate: '19 Mar 2027', potType: 'Aluminium stew pot, 34 cm', xrfPb: 'Not detected (sample)', tester: 'RECAST Exchange, Stall 01 (demo)' },
  { code: 'RC-24-0003', maker: 'Sample Workshop C', area: 'Kumasi', batch: 'B-0120', testDate: '02 Apr 2027', potType: 'Stainless steel pot, 30 cm', xrfPb: 'Not detected (sample)', tester: 'RECAST Exchange, Stall 02 (demo)' },
];

/** Pilot TARGETS, not results. */
export const TARGETS = [
  { label: 'Pots tested', value: 10000, suffix: '' },
  { label: 'Pots swapped', value: 5000, suffix: '' },
  { label: 'Kg of leaded metal removed', value: 10000, suffix: ' kg' },
  { label: 'School kitchens certified', value: 50, suffix: '' },
  { label: 'Partner pot makers', value: 3, suffix: '' },
];

/** Every assumption is a pilot assumption, to be validated. */
export const ASSUMPTIONS = {
  kgPerPot: 2.0,          // average weight of a traded-in pot (kg)
  potsPerHousehold: 2,    // pots swapped per household
  marginPerPot: 2.0,      // US$ margin per certified pot sold, after trade-in credit
  scrapMarginPerKg: 0.4,  // US$ margin per kg sold to formal smelters
  resultsPayPerKg: 3.0,   // US$ results-based funder payment per verified kg removed
};
