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

  const callLogoutApi = async () => {
    try {
      await SecureStore.deleteItemAsync('token');
      await SecureStore.deleteItemAsync('userId');
      await SecureStore.deleteItemAsync('firstName');
      setIsUserLoggedIn(false);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const {balance, isLoading} = useGetBalance();

  return (
    <View className='px-6 pt-4'>
      <View className='mb-4 flex-row items-center justify-between'>
        <Logo />
        {isUserLoggedIn === true ? (
          <View className='gap-2'>
            <PrimaryButton
              title={balance?.toString() + ' $' ?? '--'}
              className='px-3 py-2'
              onPress={() => router.navigate(UI_PAGES.ACCOUNT as Href)}
            />
            {/* <SecondaryButton
              title='LOGOUT'
              className='px-3 py-2'
              onPress={callLogoutApi}
            /> */}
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
