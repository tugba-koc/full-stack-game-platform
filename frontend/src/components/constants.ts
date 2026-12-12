const heroSlides = [
  {
    id: 'lotto-royale',
    titleKey: 'home.hero.lottoRoyale.title',
    subtitleKey: 'home.hero.lottoRoyale.subtitle',
    image:
      'https://plus.unsplash.com/premium_photo-1718306013082-eb1c58ff973a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'number-drift',
    titleKey: 'home.hero.luckySevenRush.title',
    subtitleKey: 'home.hero.luckySevenRush.subtitle',
    image:
      'https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fortune-draw',
    titleKey: 'home.hero.fortuneDraw.title',
    subtitleKey: 'home.hero.fortuneDraw.subtitle',
    image:
      'https://images.unsplash.com/photo-1593453917923-c3f751aab514?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

const quickPicks = [
  {
    id: 'action',
    labelKey: 'home.quickPicks.action.label',
    descriptionKey: 'home.quickPicks.action.description',
    icon: 'flash',
    accent: 'bg-amber-300',
  },
  {
    id: 'racing',
    labelKey: 'home.quickPicks.racing.label',
    descriptionKey: 'home.quickPicks.racing.description',
    icon: 'speedometer',
    accent: 'bg-sky-300',
  },
  {
    id: 'strategy',
    labelKey: 'home.quickPicks.strategy.label',
    descriptionKey: 'home.quickPicks.strategy.description',
    icon: 'layers',
    accent: 'bg-emerald-300',
  },
  {
    id: 'co-op',
    labelKey: 'home.quickPicks.coOp.label',
    descriptionKey: 'home.quickPicks.coOp.description',
    icon: 'people',
    accent: 'bg-rose-300',
  },
];

const spotlightCards = [
  {
    id: 'battle-pass',
    eyebrowKey: 'home.spotlight.battlePass.eyebrow',
    titleKey: 'home.spotlight.battlePass.title',
    descriptionKey: 'home.spotlight.battlePass.description',
  },
  {
    id: 'streamers',
    eyebrowKey: 'home.spotlight.creatorShowdown.eyebrow',
    titleKey: 'home.spotlight.creatorShowdown.title',
    descriptionKey: 'home.spotlight.creatorShowdown.description',
  },
];

const TIME_LIMIT = 10;

export { heroSlides, quickPicks, spotlightCards, TIME_LIMIT };
