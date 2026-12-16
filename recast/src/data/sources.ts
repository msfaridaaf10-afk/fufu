export type Tag = 'Health' | 'Cookware' | 'Ghana' | 'Global' | 'Funding' | 'Solutions';

export interface Source {
  id: number;
  org: string;
  title: string;
  year: string;
  /** One-line takeaway, in our own words. */
  takeaway: string;
  /** Empty when the team has not yet attached a link. */
  url: string;
  extraUrl?: string;
  tags: Tag[];
}

/** The 17 facts from the brief. The site uses no other statistics. */
export const SOURCES: Source[] = [
  { id: 1, org: 'UNICEF & Pure Earth', title: 'The Toxic Truth', year: '2020', takeaway: 'About 1 in 3 children, up to 800 million, have blood lead at or above 5 µg/dL.', url: 'https://www.unicef.org/reports/toxic-truth-childrens-exposure-to-lead-pollution-2020', tags: ['Health', 'Global'] },
  { id: 2, org: 'The Lancet Planetary Health', title: 'Global health burden and cost of lead exposure', year: '2023', takeaway: 'In 2019, lead was linked to 5.5 million adult heart-disease deaths and 765 million IQ points lost in under-5s, costing about US$6 trillion (≈7% of global GDP).', url: 'https://pubmed.ncbi.nlm.nih.gov/37714172/', tags: ['Health', 'Global'] },
  { id: 3, org: 'Pure Earth', title: 'Cookware investment opportunity', year: '2025', takeaway: '52% of metal foodware samples across 25+ low- and middle-income countries had high lead. Most were aluminium.', url: 'https://www.pureearth.org/wp-content/uploads/2025/07/COOKWARE-INVESTMENT-OPPORTUNITY.pdf', tags: ['Cookware', 'Global'] },
  { id: 4, org: 'Pure Earth', title: 'Ghana national blood lead level survey', year: '—', takeaway: '224 of 293 household pots (77%) tested in a Ghana national study could leach dangerous lead.', url: 'https://www.pureearth.org/project/ghana-national-blood-lead-level-survey/', tags: ['Ghana', 'Cookware'] },
  { id: 5, org: 'Peer-reviewed study (PMC)', title: 'Artisanal aluminium cookware and its scrap sources', year: '—', takeaway: 'Artisanal pots are cast from scrap: engine parts, radiators, cans and old appliances.', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7495850/', tags: ['Cookware'] },
  { id: 6, org: 'Peer-reviewed study (PubMed)', title: '"Cleaner" scrap and metal leaching', year: '—', takeaway: 'Choosing cleaner-looking scrap did not stop metals leaching from artisanal pots.', url: 'https://pubmed.ncbi.nlm.nih.gov/35100934/', tags: ['Cookware', 'Solutions'] },
  { id: 7, org: 'Peer-reviewed study (PubMed)', title: 'Lead leaching by cookware material', year: '—', takeaway: 'Stainless steel leached far less lead than aluminium and brass cookware.', url: 'https://pubmed.ncbi.nlm.nih.gov/38773235/', tags: ['Cookware', 'Solutions'] },
  { id: 8, org: 'Pure Earth', title: '2026 Impact Report', year: '2026', takeaway: 'Ghana has published its first legal lead limit for aluminium cookware.', url: 'https://www.pureearth.org/2026-impact/', tags: ['Ghana', 'Solutions'] },
  { id: 9, org: 'Clinton Foundation', title: 'Partnership for a Lead-Free Future', year: '—', takeaway: 'An initial US$150 million for lead mitigation in developing countries through 2030.', url: 'https://www.clintonfoundation.org/?p=97907', tags: ['Funding', 'Global'] },
  { id: 10, org: 'Stanford King Center', title: 'Initiative on combating lead exposure', year: '—', takeaway: 'Removing lead from turmeric in Bangladesh cut test subjects\u2019 blood lead by about 30% on average.', url: 'https://kingcenter.stanford.edu/our-work/research-initiatives/initiative-combating-lead-exposure', tags: ['Solutions', 'Global'] },
  { id: 11, org: 'Wikipedia', title: 'Suame Magazine', year: '—', takeaway: 'Suame Magazine in Kumasi, our pilot area, is an artisan district with an estimated 200,000 workers.', url: 'https://en.wikipedia.org/wiki/Suame_Magazine', tags: ['Ghana'] },
  { id: 12, org: 'UNICEF', title: 'A third of the world\u2019s children poisoned by lead', year: '2020', takeaway: 'Nearly half of the children with elevated blood lead live in South Asia.', url: 'https://www.unicef.org/press-releases/third-worlds-children-poisoned-lead-new-groundbreaking-analysis-says', tags: ['Health', 'Global'] },
  { id: 13, org: 'Pure Earth', title: 'Cookware projects in Peru, Colombia and India', year: '—', takeaway: 'Pure Earth targets lead-contaminated cookware in Peru and Colombia, and works on spices and cookware in India.', url: 'https://pureearth.org/?p=30264', extraUrl: 'https://pureearth.org/?p=29335', tags: ['Cookware', 'Global', 'Solutions'] },
  { id: 14, org: 'Pure Earth', title: 'Audacious Project fact sheet', year: '2026', takeaway: 'Pure Earth is helping governments in 20+ countries, aiming to protect 500 million children from lead by 2033.', url: 'https://www.pureearth.org/wp-content/uploads/2026/03/Pure-Earth-Audacious-Project-Fact-Sheet.pdf', tags: ['Global', 'Funding', 'Solutions'] },
  { id: 15, org: 'US Food & Drug Administration', title: 'Warning about imported cookware that may leach lead', year: '2025', takeaway: 'Imported aluminium and brass cookware has triggered US FDA lead warnings.', url: 'https://www.fda.gov/food/alerts-advisories-safety-information/fda-issues-warning-about-imported-cookware-may-leach-lead-august-2025', tags: ['Cookware', 'Global'] },
  { id: 16, org: 'UN Environment Programme', title: 'Era of leaded petrol over', year: '2021', takeaway: 'Leaded petrol ended worldwide in July 2021, when Algeria stopped selling it, after a 19-year UNEP-led campaign.', url: 'https://www.unep.org/en/news-and-stories/press-release/era-leaded-petrol-over-eliminating-major-threat-human-and-planetary', tags: ['Global', 'Solutions'] },
  { id: 17, org: 'Health agencies & NGOs', title: 'Earlier pot-swap programmes', year: '—', takeaway: 'Pot swaps have been tried before: a US cookware exchange, and a Ghana trial whose blood-lead results are still pending. RECAST aims to be the first self-sustaining business model for it.', url: '', tags: ['Solutions', 'Ghana'] },
];

export const sourceById = (id: number) => SOURCES.find(s => s.id === id)!;
