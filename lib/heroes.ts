/** Art-directed hero photography — desktop (h) + mobile (v) AVIF pairs. */

export const HERO_IDS = [
  "acceptance",
  "ballet",
  "belongings",
  "college",
  "community",
  "firsthome",
  "forest",
  "fundgrandkids",
  "grandma",
  "kiss",
  "hospital",
  "piano",
  "redwoods",
  "sellbusiness",
  "soil",
  "table",
  "travel",
  "travel2",
  "vineyard",
  "zoom",
] as const;

export type HeroId = (typeof HERO_IDS)[number];

export type HeroAsset = {
  id: HeroId;
  /** Horizontal 2400×1200 (2:1) */
  desktop: string;
  /** Vertical 1600×2000 (4:5) */
  mobile: string;
  alt: string;
};

const base = "/photography/heroes";

export const HEROES: Record<HeroId, HeroAsset> = {
  acceptance: {
    id: "acceptance",
    desktop: `${base}/fv-hero-acceptance-h.avif`,
    mobile: `${base}/fv-hero-acceptance-v.avif`,
    alt: "Three generations erupt in joy at a college acceptance on screen.",
  },
  ballet: {
    id: "ballet",
    desktop: `${base}/fv-hero-ballet-h.avif`,
    mobile: `${base}/fv-hero-ballet-v.avif`,
    alt: "A young dancer watches older ballerinas rehearse in a sunlit studio.",
  },
  belongings: {
    id: "belongings",
    desktop: `${base}/fv-hero-belongings-h.avif`,
    mobile: `${base}/fv-hero-belongings-v.avif`,
    alt: "Three generations sort through a box of family photographs together.",
  },
  college: {
    id: "college",
    desktop: `${base}/fv-hero-college-h.avif`,
    mobile: `${base}/fv-hero-college-v.avif`,
    alt: "A parent kisses a young adult’s temple in a close embrace outside the family home.",
  },
  community: {
    id: "community",
    desktop: `${base}/fv-hero-community-h.avif`,
    mobile: `${base}/fv-hero-community-v.avif`,
    alt: "A youth soccer team in Fairview Capital jerseys poses on a Marin field with Mount Tam behind them.",
  },
  firsthome: {
    id: "firsthome",
    desktop: `${base}/fv-hero-firsthome-h.avif`,
    mobile: `${base}/fv-hero-firsthome-v.avif`,
    alt: "A young couple shares a laugh among moving boxes in a new home.",
  },
  forest: {
    id: "forest",
    desktop: `${base}/fv-hero-forest-h.avif`,
    mobile: `${base}/fv-hero-forest-v.avif`,
    alt: "A young person and a dog stand among tall redwoods, looking up toward the light.",
  },
  fundgrandkids: {
    id: "fundgrandkids",
    desktop: `${base}/fv-hero-fundgrandkids-h.avif`,
    mobile: `${base}/fv-hero-fundgrandkids-v.avif`,
    alt: "A grandmother and a young boy reach toward each other in a grassy field.",
  },
  grandma: {
    id: "grandma",
    desktop: `${base}/fv-hero-grandma-h.avif`,
    mobile: `${base}/fv-hero-grandma-v.avif`,
    alt: "A grandmother leans in close, telling a story to rapt grandchildren.",
  },
  kiss: {
    id: "kiss",
    desktop: `${base}/fv-hero-kiss-h.avif`,
    mobile: `${base}/fv-hero-kiss-v.avif`,
    alt: "A grandmother blows a kiss, and her grandchildren copy her.",
  },
  hospital: {
    id: "hospital",
    desktop: `${base}/fv-hero-hospital-h.avif`,
    mobile: `${base}/fv-hero-hospital-v.avif`,
    alt: "A quiet moment of care in a hospital room lit by a window.",
  },
  piano: {
    id: "piano",
    desktop: `${base}/fv-hero-piano-h.avif`,
    mobile: `${base}/fv-hero-piano-v.avif`,
    alt: "A musician at a grand piano, absorbed in concentrated work.",
  },
  redwoods: {
    id: "redwoods",
    desktop: `${base}/fv-hero-redwoods-h.avif`,
    mobile: `${base}/fv-hero-redwoods-v.avif`,
    alt: "A person and their dog stand among towering California redwoods.",
  },
  sellbusiness: {
    id: "sellbusiness",
    desktop: `${base}/fv-hero-sellbusiness-h.avif`,
    mobile: `${base}/fv-hero-sellbusiness-v.avif`,
    alt: "A business owner stands in her workshop, hands on hips, smiling.",
  },
  soil: {
    id: "soil",
    desktop: `${base}/fv-hero-soil-h.avif`,
    mobile: `${base}/fv-hero-soil-v.avif`,
    alt: "A weathered hand presses into freshly turned soil in a wide, furrowed field.",
  },
  table: {
    id: "table",
    desktop: `${base}/fv-hero-table-h.avif`,
    mobile: `${base}/fv-hero-table-v.avif`,
    alt: "A couple laughs together over coffee at a kitchen table by a bright window.",
  },
  travel: {
    id: "travel",
    desktop: `${base}/fv-hero-travel-h.avif`,
    mobile: `${base}/fv-hero-travel-v.avif`,
    alt: "A mother and two children share a joyful hug while traveling.",
  },
  travel2: {
    id: "travel2",
    desktop: `${base}/fv-hero-travel2-h.avif`,
    mobile: `${base}/fv-hero-travel2-v.avif`,
    alt: "Two travelers walk a desert path toward the pyramids.",
  },
  vineyard: {
    id: "vineyard",
    desktop: `${base}/fv-hero-vineyard-h.avif`,
    mobile: `${base}/fv-hero-vineyard-v.avif`,
    alt: "Rows of vines run toward hazy hills in low morning light.",
  },
  zoom: {
    id: "zoom",
    desktop: `${base}/fv-hero-zoom-h.avif`,
    mobile: `${base}/fv-hero-zoom-v.avif`,
    alt: "An advisor smiles at a laptop during a video conversation.",
  },
};
