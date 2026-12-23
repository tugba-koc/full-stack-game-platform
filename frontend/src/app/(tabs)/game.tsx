import {
  heroSlides } from '@/components/constants';
import { AnimatedBackground,
  HeroSlide } from '@/components/partials';
import AppText from '@/components/atoms/text/app-text';
import { View } from 'react-native';

export default function GameTab() {
  return (
    <View className='flex-1'>
      <AnimatedBackground />
      <View className='px-4 pt-10'>
        <AppText className='text-3xl font-bold text-red-black'> Games </AppText>
        <HeroSlide heroSlides={heroSlides} />
      </View>
    </View>
  );
}
