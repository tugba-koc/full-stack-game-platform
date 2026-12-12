import React from 'react';
import {
  EntryModule,
  HeroSlide,
  SpotlightCards,
  TableCategorization,
} from '@/components/partials';
import { heroSlides, quickPicks, spotlightCards } from '@/components/constants';
import { View } from 'react-native';

const HomeSections = () => (
  <View>
    <HeroSlide heroSlides={heroSlides} />
    <EntryModule />
    <TableCategorization data={quickPicks} />
    <SpotlightCards data={spotlightCards} />
  </View>
);

export default HomeSections;
