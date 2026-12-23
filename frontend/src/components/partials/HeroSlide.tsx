import useCheckGameBalance from '@/hooks/useCheckGameBalance';
import {
  useRouter } from 'expo-router';
import AppText from '@/components/atoms/text/AppText';
import React, { useState } from 'react';
import {
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View
} from 'react-native';
import { heroStyles } from './home.styles';
import { useTranslation } from 'react-i18next';

export default function HeroSlide({
  heroSlides,
}: {
  heroSlides: {
    id: string;
    image: string;
    titleKey: string;
    subtitleKey: string;
  }[];
}) {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const { t } = useTranslation();

  const [activeSlide, setActiveSlide] = useState(0);
  const { isCheckingBalance, checkGameBalance } = useCheckGameBalance();

  const sliderCardWidth = Math.min(width - 48, 360);
  const cardStyles = StyleSheet.create({
    card: {
      height: 420,
      marginRight: 16,
      width: sliderCardWidth,
    },
  });

  const handleSliderMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (sliderCardWidth + 16));
    setActiveSlide(Math.max(0, Math.min(index, heroSlides.length - 1)));
  };

  const handleGamePress = async () => {
    if (await checkGameBalance()) router.push('/games/lotto-royale');
  };

  return (
    <>
      <ScrollView
        horizontal
        pagingEnabled={false}
        decelerationRate='fast'
        onMomentumScrollEnd={handleSliderMomentumEnd}
        showsHorizontalScrollIndicator={false}
        snapToAlignment='start'
        snapToInterval={sliderCardWidth + 16}
        contentContainerStyle={heroStyles.scrollContent}
      >
        {heroSlides.map(({ id, image, titleKey, subtitleKey }) => (
          <Pressable
            key={id}
            accessibilityRole='button'
            accessibilityLabel={t('home.entry.play', {
              title: t(titleKey),
            })}
            disabled={isCheckingBalance}
            onPress={() => void handleGamePress()}
          >
            <ImageBackground
              source={{ uri: image }}
              imageStyle={heroStyles.cardImage}
              style={cardStyles.card}
            >
              <View className='flex-1 justify-between rounded-[28px] bg-black/25 p-6'>
                <View className='self-start rounded-full bg-white/85 px-4 py-2'>
                  <AppText className='text-xs font-bold uppercase tracking-[2px] text-[#2f221b]'>
                    {t('home.heroRecommendation')}
                  </AppText>
                </View>

                <View>
                  <AppText className='text-3xl font-black leading-9 text-white'>
                    {t(titleKey)}
                  </AppText>
                  <AppText className='mt-3 text-base leading-6 text-white/90'>
                    {t(subtitleKey)}
                  </AppText>
                </View>
              </View>
            </ImageBackground>
          </Pressable>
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
    </>
  );
}
