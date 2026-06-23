import React, { useState } from 'react';
import InputField from '../Form/InputField';
import { Text, TouchableOpacity, View } from 'react-native';
import PrimaryButton from '../Buttons/PrimaryButton';
import { useRouter } from 'expo-router';
import { UI_PAGES } from './constants';

const WelcomeScreen = () => {
  const router = useRouter();

  return (
    <View className='px-4 gap-4 flex-1 justify-center items-center'>
      <Text className='text-2xl font-bold text-center text-slate-900'>
        Welcome to the Game Platform
      </Text>
      <PrimaryButton
        disabled={false}
        title='Go to Home Screen'
        onPress={() => router.navigate(UI_PAGES.HOME)}
      />
    </View>
  );
};

export default WelcomeScreen;
