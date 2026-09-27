import React from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Logo from './Logo';
import PrimaryButton from '../Buttons/PrimaryButton';
import { UI_PAGES } from '../screens/constants';

const EntranceDescription = () => {
  const router = useRouter();
  return (
    <View className='px-6 pt-4'>
      <View className='mb-4 flex-row items-center justify-between'>
        <Logo />
        <PrimaryButton
          title='Login'
          className='px-3 py-2'
          onPress={() => router.navigate(UI_PAGES.LOGIN)}
        />
      </View>
      <Text className='mt-3 text-4xl font-black leading-[44px] text-[#1f1b17]'>
        Discover your next{`\n`}favorite battleground.
      </Text>
      <Text className='mt-3 max-w-[320px] text-base leading-6 text-[#5b5149]'>
        Featured tournaments, fresh releases, and social play all in one
        polished home screen.
      </Text>
    </View>
  );
};

export default EntranceDescription;
