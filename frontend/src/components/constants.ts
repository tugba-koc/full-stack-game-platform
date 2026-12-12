const heroSlides = [
  {
    id: 'lotto-royale',
    title: 'Lotto Royale',
    subtitle: '3-ball frenzy • instant cash prizes',
    image:
      'https://plus.unsplash.com/premium_photo-1718306013082-eb1c58ff973a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'number-drift',
    title: 'Lucky 7 Rush',
    subtitle: 'Daily numbers • bonus rounds • high-value payouts',
    image:
      'https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fortune-draw',
    title: 'Fortune Draw',
    subtitle: 'Quick picks • prize pool • leaderboard jackpots',
    image:
      'https://images.unsplash.com/photo-1593453917923-c3f751aab514?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

const quickPicks = [
  {
    id: 'action',
    label: 'Action',
    description: 'Curated matches and events tailored for action fans.',
    icon: 'flash',
    accent: 'bg-amber-300',
  },
  {
    id: 'racing',
    label: 'Racing',
    description: 'Curated matches and events tailored for racing fans.',
    icon: 'speedometer',
    accent: 'bg-sky-300',
  },
  {
    id: 'strategy',
    label: 'Strategy',
    description: 'Curated matches and events tailored for strategy fans.',
    icon: 'layers',
    accent: 'bg-emerald-300',
  },
  {
    id: 'co-op',
    label: 'Co-op',
    description: 'Curated matches and events tailored for co-op fans.',
    icon: 'people',
    accent: 'bg-rose-300',
  },
];

const spotlightCards = [
  {
    id: 'battle-pass',
    eyebrow: 'Season event',
    title: 'Battle Pass 07',
    description:
      'Finish missions and unlock 42 cosmetic rewards before the season ends.',
  },
  {
    id: 'streamers',
    eyebrow: 'Live now',
    title: 'Creator Showdown',
    description:
      'Watch top streamers face off and grab bonus loot from the live event page.',
  },
];

const TIME_LIMIT = 10;

const homeCopy = {
  brand: 'Gaming Platform',
  heroRecommendation: 'Highly Recommended',
  spotlightHeading: 'Spotlight',
  quickPicksHeading: 'Quick picks',
} as const;

export { heroSlides, homeCopy, quickPicks, spotlightCards, TIME_LIMIT };
