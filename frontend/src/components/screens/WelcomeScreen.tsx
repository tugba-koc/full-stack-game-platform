import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import PrimaryButton from '../Buttons/PrimaryButton';
import { Href, useRouter } from 'expo-router';
import { UI_PAGES } from './constants';

import * as SecureStore from 'expo-secure-store';

const WelcomeScreen = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState('Player');

  useEffect(() => {
    const loadFirstName = async () => {
      const storedFirstName = await SecureStore.getItemAsync('firstName');
      if (storedFirstName?.trim()) {
        setFirstName(storedFirstName);
      }
    };

    loadFirstName();
  }, []);

  return (
    <View className='px-4 gap-4 flex-1 justify-center items-center'>
      <Text className='text-2xl font-bold text-center text-slate-900'>
        Welcome to the Gaming Platform {firstName}!
      </Text>
      <PrimaryButton
        disabled={false}
        title='Go to Home Screen'
        onPress={() => router.navigate(UI_PAGES.HOME as Href)}
      />
    </View>
  );
};

export default WelcomeScreen;
