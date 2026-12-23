import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import PrimaryButton from '../Buttons/PrimaryButton';

const SLIDE_COUNT = 3;
const FIRST_SLIDE = 0;
const LAST_SLIDE = SLIDE_COUNT - 1;
const HORIZONTAL_PADDING = 24;
const CARD_GAP = 16;
const CARD_RADIUS = 32;
const DISCOVER_IMAGE: ImageSourcePropType = {
  uri: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=85',
};
const PROFILE_IMAGE: ImageSourcePropType = {
  uri: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
};

const slides = [
  {
    id: 'discover',
    icon: 'sparkles-outline',
    color: 'bg-[#f3e8ff]',
    iconColor: '#9333ea',
    image: DISCOVER_IMAGE,
    titleKey: 'welcome.steps.discover.title',
    descriptionKey: 'welcome.steps.discover.description',
    accessibilityLabelKey: 'welcome.steps.discover.accessibilityLabel',
  },
  {
    id: 'play',
    icon: 'person-add-outline',
    color: 'bg-[#e0f2fe]',
    iconColor: '#0284c7',
    image: PROFILE_IMAGE,
    titleKey: 'welcome.steps.play.title',
    descriptionKey: 'welcome.steps.play.description',
    accessibilityLabelKey: 'welcome.steps.play.accessibilityLabel',
  },
  {
    id: 'rewards',
    icon: 'people-outline',
    color: 'bg-[#172554]',
    iconColor: '#fbbf24',
    titleKey: 'welcome.steps.rewards.title',
    descriptionKey: 'welcome.steps.rewards.description',
    accessibilityLabelKey: 'welcome.steps.rewards.accessibilityLabel',
  },
] as const;

const CommunityNetworkVisual = () => (
  <View className='h-28 w-full'>
    <View className='absolute left-12 top-8 h-1 w-32 rotate-[20deg] rounded-full bg-amber-500/45' />
    <View className='absolute right-12 top-8 h-1 w-32 -rotate-[20deg] rounded-full bg-amber-500/45' />
    <View className='absolute left-16 top-16 h-1 w-28 -rotate-[28deg] rounded-full bg-amber-500/45' />
    <View className='absolute right-16 top-16 h-1 w-28 rotate-[28deg] rounded-full bg-amber-500/45' />
    <View className='absolute left-1/2 top-10 h-1 w-24 -translate-x-1/2 rounded-full bg-amber-500/45' />
    <View className='absolute left-3 top-1 items-center justify-center rounded-full bg-white/90 p-2'>
      <Ionicons name='person-outline' size={22} color='#d97706' />
    </View>
    <View className='absolute left-1/2 top-0 -translate-x-1/2 items-center justify-center rounded-full bg-white p-3'>
      <Ionicons name='people-outline' size={28} color='#d97706' />
    </View>
    <View className='absolute right-3 top-1 items-center justify-center rounded-full bg-white/90 p-2'>
      <Ionicons name='person-outline' size={22} color='#d97706' />
    </View>
    <View className='absolute bottom-0 left-16 items-center justify-center rounded-full bg-white/90 p-2'>
      <Ionicons name='person-outline' size={22} color='#d97706' />
    </View>
    <View className='absolute bottom-0 right-16 items-center justify-center rounded-full bg-white/90 p-2'>
      <Ionicons name='person-outline' size={22} color='#d97706' />
    </View>
  </View>
);

const CommunityGradient = () => (
  <>
    <View className='absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-700/70' />
    <View className='absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-950/80' />
    <View className='absolute inset-0 bg-slate-950/20' />
  </>
);

type WelcomeCarouselProps = {
  onComplete: () => void;
};

const WelcomeCarousel = ({ onComplete }: WelcomeCarouselProps) => {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<(typeof slides)[number]>>(null);
  const [activeIndex, setActiveIndex] = useState(FIRST_SLIDE);
  const cardWidth = width - HORIZONTAL_PADDING * 2;
  const isLastSlide = activeIndex === LAST_SLIDE;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(
      event.nativeEvent.contentOffset.x / (cardWidth + CARD_GAP),
    );
    setActiveIndex(Math.max(FIRST_SLIDE, Math.min(nextIndex, LAST_SLIDE)));
  };

  const goToNextSlide = () => {
    if (isLastSlide) {
      onComplete();
      return;
    }

    listRef.current?.scrollToIndex({
      index: activeIndex + 1,
      animated: true,
    });
  };

  return (
    <View className='flex-1 justify-between'>
      <View className='flex-row items-center justify-between px-6 pt-3'>
        <Text className='text-xs font-bold uppercase tracking-[2px] text-slate-500'>
          {t('welcome.eyebrow')}
        </Text>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel={t('welcome.skip')}
          className='rounded-full px-3 py-2'
          onPress={onComplete}
        >
          <Text className='font-semibold text-slate-500'>
            {t('welcome.skip')}
          </Text>
        </Pressable>
      </View>

      <View>
        <Text className='px-6 pb-6 text-4xl font-black leading-10 text-slate-950'>
          {t('welcome.title')}
        </Text>
        <FlatList
          ref={listRef}
          data={slides}
          horizontal
          pagingEnabled={false}
          showsHorizontalScrollIndicator={false}
          snapToInterval={cardWidth + CARD_GAP}
          decelerationRate='fast'
          contentContainerStyle={{ paddingHorizontal: HORIZONTAL_PADDING }}
          ItemSeparatorComponent={() => <View style={{ width: CARD_GAP }} />}
          keyExtractor={(item) => item.id}
          onMomentumScrollEnd={handleScroll}
          renderItem={({ item }) => (
            <View
              accessible
              accessibilityLabel={t(item.accessibilityLabelKey)}
              className={`${item.color} justify-between p-7`}
              style={{
                width: cardWidth,
                minHeight: width * 0.95,
                borderRadius: CARD_RADIUS,
                overflow: 'hidden',
              }}
            >
              {item.id === 'rewards' ? <CommunityGradient /> : null}
              {item.id === 'rewards' ? <CommunityNetworkVisual /> : null}
              {item.image ? (
                <>
                  <Image
                    accessibilityIgnoresInvertColors
                    source={item.image}
                    style={StyleSheet.absoluteFillObject}
                    resizeMode='cover'
                  />
                  <View className='absolute inset-0 bg-slate-950/35' />
                </>
              ) : null}
              <View className='h-16 w-16 items-center justify-center rounded-2xl bg-white/80'>
                <Ionicons name={item.icon} size={32} color={item.iconColor} />
              </View>
              <View>
                <Text
                  className={`mb-3 text-3xl font-black leading-9 ${
                    item.image || item.id === 'rewards'
                      ? 'text-white'
                      : 'text-slate-950'
                  }`}
                >
                  {t(item.titleKey)}
                </Text>
                <Text
                  className={`text-base leading-6 ${
                    item.image || item.id === 'rewards'
                      ? 'text-white/90'
                      : 'text-slate-700'
                  }`}
                >
                  {t(item.descriptionKey)}
                </Text>
              </View>
            </View>
          )}
        />
      </View>

      <View className='px-6 pb-6 pt-5'>
        <View
          accessible
          accessibilityLabel={t('welcome.progress', {
            current: activeIndex + 1,
            total: SLIDE_COUNT,
          })}
          className='mb-5 flex-row items-center justify-between'
        >
          <View className='flex-row gap-2'>
            {slides.map((slide, index) => (
              <View
                key={slide.id}
                className={`h-2 rounded-full ${
                  index === activeIndex ? 'w-8 bg-slate-950' : 'w-2 bg-slate-300'
                }`}
              />
            ))}
          </View>
          <Text className='text-sm font-semibold text-slate-400'>
            {activeIndex + 1}/{SLIDE_COUNT}
          </Text>
        </View>
        <PrimaryButton
          title={t(isLastSlide ? 'welcome.start' : 'welcome.next')}
          onPress={goToNextSlide}
          className='min-h-14 bg-slate-950'
        />
      </View>
    </View>
  );
};

export default WelcomeCarousel;
