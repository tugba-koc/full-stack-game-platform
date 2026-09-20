import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { TableCategorization } from '@/components/partials';
import 'react-native-get-random-values';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedBackground, EntranceDescription, EntryModule, HeroSlide } from '@/components/partials';
import { heroSlides, quickPicks } from '@/components/constants';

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

        <View className='mt-8 px-6'>
          <Text className='text-2xl font-black text-[#1f1b17]'>Spotlight</Text>

          {spotlightCards.map((card) => (
            <View key={card.id} className='mt-4 rounded-[24px] bg-white p-5'>
              <Text className='text-xs font-bold uppercase tracking-[2px] text-[#9a5b38]'>
                {card.eyebrow}
              </Text>
              <Text className='mt-2 text-xl font-black text-[#1f1b17]'>
                {card.title}
              </Text>
              <Text className='mt-2 text-sm leading-6 text-[#5b5149]'>
                {card.description}
              </Text>
            </View>
          ))}
        </View>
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
