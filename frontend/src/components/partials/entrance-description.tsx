import React, { useEffect, useState } from 'react';
import AppText from '@/components/atoms/text/app-text';
import {
  View
} from 'react-native';
import { Href, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import Logo from './logo-item';
import PrimaryButton from '../atoms/buttons/primary-button';
import { UI_PAGES } from '../screens/constants';
import SecondaryButton from '../atoms/buttons/secondary-button';
import useGetBalance from '@/hooks/use-get-balance';
import { clearSession } from '@/helper';
import { useTranslation } from 'react-i18next';
const EntranceDescription = () => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean | null>(null);
  const router = useRouter();
  const { t } = useTranslation();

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
              <AppText className='text-lg font-bold text-red-600'>
                {t('home.entrance.balance', { value: showBalance ?? '--' })}
              </AppText>
            </View>
            <SecondaryButton
              title={t('home.entry.logout')}
              className='px-3 py-2'
              onPress={() => void clearSession()}
            />
          </View>
        ) : (
          <PrimaryButton
            title={t('home.entrance.login')}
            className='px-3 py-2'
            onPress={() => router.navigate(UI_PAGES.LOGIN as Href)}
          />
        )}
      </View>
      <AppText className='mt-3 text-4xl font-black leading-[44px] text-[#1f1b17]'>
        {t('home.entrance.title')}
      </AppText>
      <AppText className='mt-3 max-w-[320px] text-base leading-6 text-[#5b5149]'>
        {t('home.entrance.description')}
      </AppText>
    </View>
  );
};

export default EntranceDescription;
