import React, { useRef, useState } from 'react';
import AppText from '@/components/atoms/text/app-text';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  useWindowDimensions,
  View
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PrimaryButton from '../atoms/buttons/primary-button';
import AppButton from '../atoms/buttons/app-button';
import styles from './welcome-carousel.styles';

const SLIDE_COUNT = 3;
const FIRST_SLIDE = 0;
const LAST_SLIDE = SLIDE_COUNT - 1;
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
    image: undefined,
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
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<(typeof slides)[number]>>(null);
  const [activeIndex, setActiveIndex] = useState(FIRST_SLIDE);
  const [slideHeight, setSlideHeight] = useState<number>();
  const isLastSlide = activeIndex === LAST_SLIDE;
  const isDarkSlide =
    Boolean(slides[activeIndex].image) ||
    slides[activeIndex].id === 'rewards';

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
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
    <View
      className='flex-1'
      onLayout={(event) => setSlideHeight(event.nativeEvent.layout.height)}
    >
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate='fast'
        contentContainerStyle={styles.listContent}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <View
            accessible
            accessibilityLabel={t(item.accessibilityLabelKey)}
            className={`${item.color} flex-1 justify-end px-7 pb-40 pt-24`}
            style={[styles.slide, { height: slideHeight, width }]}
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
                <View className='absolute inset-0 bg-slate-950/55' />
              </>
            ) : null}
            <View>
              <AppText
                className={`mb-3 text-3xl font-black leading-9 ${
                  item.image || item.id === 'rewards'
                    ? 'text-white'
                    : 'text-slate-950'
                }`}
              >
                {t(item.titleKey)}
              </AppText>
              <AppText
                className={`text-base leading-6 ${
                  item.image || item.id === 'rewards'
                    ? 'text-white/90'
                    : 'text-slate-700'
                }`}
              >
                {t(item.descriptionKey)}
              </AppText>
            </View>
          </View>
        )}
      />

      <View pointerEvents='box-none' className='absolute inset-0'>
        <View
          className='flex-row items-center justify-between px-6'
          style={[styles.header, { paddingTop: insets.top + 24 }]}
        >
          <View>
            <AppText
              className={`text-xs font-bold uppercase tracking-[2px] ${
                isDarkSlide ? 'text-white/80' : 'text-slate-500'
              }`}
            >
              {t('welcome.eyebrow')}
            </AppText>
            <AppText
              className={`mt-2 text-4xl font-black leading-10 ${
                isDarkSlide ? 'text-white' : 'text-slate-950'
              }`}
            >
              {t('welcome.title')}
            </AppText>
          </View>
          <AppButton
            variant='ghost'
            accessibilityRole='button'
            accessibilityLabel={t('welcome.skip')}
            className='rounded-full px-3 py-2'
            textClassName={
              isDarkSlide ? 'text-white' : 'text-slate-500'
            }
            onPress={onComplete}
            title={t('welcome.skip')}
          />
        </View>

        <View
          className='absolute bottom-0 left-0 right-0 px-6 pt-5'
          style={{ paddingBottom: insets.bottom + 24 }}
        >
        <View
          accessible
          accessibilityLabel={t('welcome.progress', {
            current: activeIndex + 1,
            total: SLIDE_COUNT,
          })}
          className='mb-5 flex-row items-center justify-center'
        >
          <View className='flex-row gap-2'>
            {slides.map((slide, index) => (
              <View
                key={slide.id}
                className={`h-2 rounded-full ${
                  index === activeIndex
                    ? `w-8 ${isDarkSlide ? 'bg-white' : 'bg-slate-950'}`
                    : `w-2 ${isDarkSlide ? 'bg-white/50' : 'bg-slate-300'}`
                }`}
              />
            ))}
          </View>
        </View>
        <PrimaryButton
          title={t(isLastSlide ? 'welcome.start' : 'welcome.next')}
          onPress={goToNextSlide}
          className='min-h-14 !bg-red-500'
        />
      </View>
      </View>
    </View>
  );
};

export default WelcomeCarousel;
