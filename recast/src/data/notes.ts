/** Field Notes: short editorial articles, in our own words. Paragraph text may cite sources by id. */
export interface Note { slug: string; title: string; dek: string; read: string; paras: { text: string; cite?: number[] }[] }

export const NOTES: Note[] = [
  {
    slug: 'cleaner-scrap', title: 'Why cleaner scrap isn’t the answer', read: '3 min',
    dek: 'Sorting scrap by eye sounds sensible. The evidence says it doesn’t work.',
    paras: [
      { text: 'Artisanal pot makers melt whatever metal they can get: engine parts, radiators, cans, old appliances. Each piece brings its own mix of alloys and coatings, and some bring lead.', cite: [5] },
      { text: 'The natural fix is to be choosier. Pick the shiny, clean-looking scrap and leave the rest. Researchers tested that idea. Pots made from “cleaner” scrap still leached metals into food.', cite: [6] },
      { text: 'The problem is that lead doesn’t announce itself. You can’t see it in a radiator fin or smell it in a melted can. Without testing every batch, a maker can’t know what went into the pot.', },
      { text: 'This isn’t a small, local quirk. Across 25+ low- and middle-income countries, more than half of metal foodware samples screened had high lead, most of them aluminium.', cite: [3] },
      { text: 'So RECAST doesn’t ask makers to sort better. We replace the input. Makers buy clean, food-grade ingot from us, we test their batches, and the leaded scrap goes to formal smelters instead of back into kitchens. For acidic dishes, we also offer stainless steel, which leached far less lead in testing.', cite: [7] },
    ],
  },
  {
    slug: 'ghana-standard', title: 'What Ghana’s new cookware standard means', read: '3 min',
    dek: 'A legal limit turns an invisible problem into a measurable one.',
    paras: [
      { text: 'Ghana has published its first legal lead limit for aluminium cookware. It sounds technical. It changes everything about how the problem can be solved.', cite: [8] },
      { text: 'Before a limit exists, a lead-safe pot is just a claim. After it exists, there is a line to test against. A test result means something to a family, a school and a regulator.' },
      { text: 'The need is large. In a Ghana national study, 224 of 293 household pots could leach dangerous lead.', cite: [4] },
      { text: 'For pot makers, a limit is a risk and an opportunity. Casting from mixed scrap becomes harder to defend. Casting from clean, tested metal becomes a selling point. RECAST exists to make that switch easy: clean ingot, batch testing and a Lead-Safe mark that buyers can check.' },
      { text: 'For schools and institutions, a limit makes a kitchen audit worth doing. You can show parents a certificate that means something.' },
    ],
  },
  {
    slug: 'leaded-petrol', title: 'What the end of leaded petrol teaches us', read: '4 min',
    dek: 'The world has removed lead from a whole product category before. Here’s what it took.',
    paras: [
      { text: 'In July 2021, Algeria sold its last litre of leaded petrol. With that, leaded petrol use ended worldwide, after a 19-year campaign led by the UN Environment Programme.', cite: [16] },
      { text: 'Our reading is that three things made the difference. A clear standard gave every country a target. A safe alternative was available and affordable. And the effort was coordinated and sustained over many years.' },
      { text: 'Cookware has its own version of each. Ghana has published its first legal limit for aluminium cookware.', cite: [8] },
      { text: 'Funding is building too. The Partnership for a Lead-Free Future starts with US$150 million for lead mitigation in developing countries through 2030.', cite: [9] },
      { text: 'The missing piece is the affordable alternative. That’s what a trade-in does: it makes the safe pot cheaper than it looks, and takes the poisoned one off the market at the same time.' },
    ],
  },
];
