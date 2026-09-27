import React from 'react';
import { TableCategorization } from '@/components/partials';
import 'react-native-get-random-values';
import {
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AnimatedBackground,
  EntranceDescription,
  EntryModule,
  HeroSlide,
  SpotlightCards,
} from '@/components/partials';
import { heroSlides, quickPicks, spotlightCards } from '@/components/constants';
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AnimatedBackground />
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <EntranceDescription />
        <HeroSlide heroSlides={heroSlides} />
        <EntryModule />
        <TableCategorization data={quickPicks} />
        <SpotlightCards data={spotlightCards} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6efe5',
  },
});
