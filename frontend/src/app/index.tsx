import React, { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import 'react-native-get-random-values';
import {
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { heroSlides } from '@/components/constants';
import { EntranceDescription, EntryModule } from '@/components/partials';

const quickPicks = [
  {
    id: 'action',
    label: 'Action',
    icon: 'flash',
    accent: 'bg-amber-300',
  },
  {
    id: 'racing',
    label: 'Racing',
    icon: 'speedometer',
    accent: 'bg-sky-300',
  },
  {
    id: 'strategy',
    label: 'Strategy',
    icon: 'layers',
    accent: 'bg-emerald-300',
  },
  {
    id: 'co-op',
    label: 'Co-op',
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

export default function HomeScreen() {

  const [activeSlide, setActiveSlide] = useState(0);
  const { width } = useWindowDimensions();

  const sliderCardWidth = Math.min(width - 48, 360);

  const handleSliderMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (sliderCardWidth + 16));
    setActiveSlide(Math.max(0, Math.min(index, heroSlides.length - 1)));
  };

  return (
    <SafeAreaView className='flex-1 bg-[#f6efe5]'>
      <View className='absolute -left-10 top-0 h-48 w-48 rounded-full bg-[#ffcab0] opacity-70' />
      <View className='absolute right-[-36px] top-28 h-40 w-40 rounded-full bg-[#9ed8ff] opacity-60' />

      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <EntranceDescription />

        <ScrollView
          horizontal
          pagingEnabled={false}
          decelerationRate='fast'
          onMomentumScrollEnd={handleSliderMomentumEnd}
          showsHorizontalScrollIndicator={false}
          snapToAlignment='start'
          snapToInterval={sliderCardWidth + 16}
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24 }}
        >
          {heroSlides.map(({ id, image, title, subtitle }) => (
            <ImageBackground
              key={id}
              source={{ uri: image }}
              imageStyle={{ borderRadius: 28 }}
              style={{ width: sliderCardWidth, height: 420, marginRight: 16 }}
            >
              <View className='flex-1 justify-between rounded-[28px] bg-black/35 p-6'>
                <View className='self-start rounded-full bg-white/85 px-4 py-2'>
                  <Text className='text-xs font-bold uppercase tracking-[2px] text-[#2f221b]'>
                    Featured Drop
                  </Text>
                </View>

                <View>
                  <Text className='text-3xl font-black leading-9 text-white'>
                    {title}
                  </Text>
                  <Text className='mt-3 text-base leading-6 text-white/90'>
                    {subtitle}
                  </Text>
                </View>
              </View>
            </ImageBackground>
          ))}
        </ScrollView>

        <View className='mt-5 flex-row items-center justify-center gap-2'>
          {heroSlides.map(({ id }, index) => (
            <View
              key={id}
              className={`h-2 rounded-full ${index === activeSlide ? 'w-6 bg-[#1f1b17]' : 'w-2 bg-[#d0b7a5]'}`}
            />
          ))}
        </View>

        <EntryModule />

        <View className='mt-8 px-6'>
          <View className='flex-row items-center justify-between'>
            <Text className='text-2xl font-black text-[#1f1b17]'>
              Quick picks
            </Text>
            <TouchableOpacity>
              <Text className='text-sm font-semibold text-[#9a5b38]'>
                See all
              </Text>
            </TouchableOpacity>
          </View>

          <View className='mt-4 flex-row flex-wrap justify-between gap-y-4'>
            {quickPicks.map((item) => (
              <TouchableOpacity
                key={item.id}
                className='w-[48%] rounded-[24px] bg-white px-4 py-5'
              >
                <View
                  className={`h-12 w-12 items-center justify-center rounded-2xl ${item.accent}`}
                >
                  <Ionicons
                    name={item.icon as keyof typeof Ionicons.glyphMap}
                    size={22}
                    color='#1f1b17'
                  />
                </View>
                <Text className='mt-4 text-lg font-bold text-[#1f1b17]'>
                  {item.label}
                </Text>
                <Text className='mt-1 text-sm leading-5 text-[#6c6259]'>
                  Curated matches and events tailored for this genre.
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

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
