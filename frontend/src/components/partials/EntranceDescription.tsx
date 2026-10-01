import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import Logo from './Logo';
import PrimaryButton from '../Buttons/PrimaryButton';
import { UI_PAGES } from '../screens/constants';
import SecondaryButton from '../Buttons/SecondaryButton';
import useGetUser from '@/hooks/useGetUser';
import useGetBalance from '@/hooks/useGetBalance';
import { clearSession } from '@/helper';
const EntranceDescription = () => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    let isActive = true;

    const loadSession = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');
        if (isActive) setIsUserLoggedIn(Boolean(token));
      } catch (error) {
        console.error('Error reading session:', error);
        if (isActive) setIsUserLoggedIn(false);
      }
    };

    void loadSession();
    return () => {
      isActive = false;
    };
  }, []);

  const { balance, isLoading } = useGetBalance();

  const showBalance = isLoading ? '...' : balance !== null && !isNaN(balance) ? balance.toString() + ' $' : '--';

  return (
    <View className='px-6 pt-4'>
      <View className='mb-4 flex-row items-center justify-between'>
        <Logo />
        {isUserLoggedIn === true ? (
          <View className='gap-2 flex flex-row items-end'>
            <View className='px-4 py-2'>
              <Text className='text-lg font-bold text-red-600'>
                Balance: {showBalance ?? '--'}
              </Text>
            </View>
            <SecondaryButton
              title='LOGOUT'
              className='px-3 py-2'
              onPress={clearSession}
            />
          </View>
        ) : (
          <PrimaryButton
            title='LOGIN'
            className='px-3 py-2'
            onPress={() => router.navigate(UI_PAGES.LOGIN as Href)}
          />
        )}
      </View>
      <Text className='mt-3 text-4xl font-black leading-[44px] text-[#1f1b17]'>
        Let's try Lotto Royale!
      </Text>
      <Text className='mt-3 max-w-[320px] text-base leading-6 text-[#5b5149]'>
        Experience the thrill of the game and win big!
      </Text>
    </View>
  );
};

export default EntranceDescription;
