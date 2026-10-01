import useCheckGameBalance from '@/hooks/useCheckGameBalance';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

export default function HeroSlide({
  heroSlides,
}: {
  heroSlides: Array<{
    id: string;
    image: string;
    title: string;
    subtitle: string;
  }>;
}) {
  const { width } = useWindowDimensions();
  const router = useRouter();

  const [activeSlide, setActiveSlide] = useState(0);
  const { isCheckingBalance, checkGameBalance } = useCheckGameBalance();

  const sliderCardWidth = Math.min(width - 48, 360);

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
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24 }}
      >
        {heroSlides.map(({ id, image, title, subtitle }) => (
          <Pressable
            key={id}
            accessibilityRole='button'
            accessibilityLabel={`Play ${title}`}
            disabled={isCheckingBalance}
            onPress={() => void handleGamePress()}
          >
            <ImageBackground
              source={{ uri: image }}
              imageStyle={{ borderRadius: 28 }}
              style={{ width: sliderCardWidth, height: 420, marginRight: 16 }}
            >
              <View className='flex-1 justify-between rounded-[28px] bg-black/25 p-6'>
                <View className='self-start rounded-full bg-white/85 px-4 py-2'>
                  <Text className='text-xs font-bold uppercase tracking-[2px] text-[#2f221b]'>
                    Highly Recommended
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
