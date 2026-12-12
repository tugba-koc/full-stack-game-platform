import { heroSlides } from '@/components/constants';
import { AnimatedBackground, HeroSlide } from '@/components/partials';
import { Text, View } from 'react-native';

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
