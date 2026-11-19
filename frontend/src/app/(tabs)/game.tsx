import { heroSlides } from '@/components/constants';
import { AnimatedBackground, Brand, HeroSlide } from '@/components/partials';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function GameTab() {
  return (
    <View className='flex-1'>
      <AnimatedBackground />
      <View className='px-4 pt-10'>
        <Text className='text-3xl font-bold text-red-black'> Games </Text>
        <HeroSlide heroSlides={heroSlides} />
      </View>
    </View>
  );
}
