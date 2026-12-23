import {
  View
} from 'react-native';
import { Href, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import AppText from '@/components/atoms/text/app-text';
import * as SecureStore from 'expo-secure-store';
import { UI_PAGES } from '../screens/constants';
import PrimaryButton from '../atoms/buttons/primary-button';
import { useTranslation } from 'react-i18next';

const EntryModule = () => {
  const [token, setToken] = useState('');
  const [firstName, setFirstName] = useState('Player');

  const router = useRouter();
  const { t } = useTranslation();

  const navigateToLogin = () => router.navigate(UI_PAGES.LOGIN as Href);
  const navigateToRegister = () => router.navigate(UI_PAGES.REGISTER as Href);

  useEffect(() => {
    const loadSession = async () => {
      const storedToken = await SecureStore.getItemAsync('token');
      const storedFirstName = await SecureStore.getItemAsync('firstName');

      setToken(storedToken ?? '');

      if (storedFirstName?.trim()) {
        setFirstName(storedFirstName);
      }
    };

    loadSession();
  }, []);

  return (
    <View className='mt-8 px-6'>
      <View className='rounded-[28px] bg-[#1f1b17] p-6'>
        <AppText className='text-sm font-semibold uppercase tracking-[2px] text-[#f6c59f]'>
          {token
            ? t('home.entry.welcomeBack', { name: firstName })
            : t('home.entry.startFast')}
        </AppText>
        <AppText className='mt-3 text-2xl font-black leading-8 text-white'>
          {token
            ? t('home.entry.rewardsReady')
            : t('home.entry.createProfile')}
        </AppText>

        <View className='mt-5 flex-row gap-3'>
          {token ? null : (
            <>
              <PrimaryButton
                className='rounded-full bg-[#d94fff]'
                title={t('home.entry.login')}
                onPress={navigateToLogin}
              />

              <PrimaryButton
                className='rounded-full border border-white/25 bg-transparent'
                title={t('home.entry.register')}
                onPress={navigateToRegister}
              />
            </>
          )}
        </View>
      </View>
    </View>
  );
};

export default EntryModule;
