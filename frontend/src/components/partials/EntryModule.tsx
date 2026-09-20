import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { UI_PAGES } from '../screens/constants';
import PrimaryButton from '../Buttons/PrimaryButton';

const EntryModule = () => {
  const [token, setToken] = useState('');
  const [firstName, setFirstName] = useState('Player');

  const router = useRouter();

  const navigateToLogin = () => router.navigate(UI_PAGES.LOGIN);
  const navigateToRegister = () => router.navigate(UI_PAGES.REGISTER);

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

  const callLogoutApi = async () => {
    try {
      await SecureStore.deleteItemAsync('token');
      await SecureStore.deleteItemAsync('firstName');
      setToken('');
      setFirstName('Player');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };
  return (
    <View className='mt-8 px-6'>
      <View className='rounded-[28px] bg-[#1f1b17] p-6'>
        <Text className='text-sm font-semibold uppercase tracking-[2px] text-[#f6c59f]'>
          {token ? `Welcome back, ${firstName}` : 'Start fast'}
        </Text>
        <Text className='mt-3 text-2xl font-black leading-8 text-white'>
          {token
            ? 'Your squad, rewards, and next matches are ready.'
            : 'Create your profile and jump into the platform in minutes.'}
        </Text>

        <View className='mt-5 flex-row gap-3'>
          {token ? (
            <TouchableOpacity
              className='rounded-full bg-[#ff8e63] px-5 py-3'
              onPress={callLogoutApi}
            >
              <Text className='text-sm font-bold text-[#2f221b]'>Logout</Text>
            </TouchableOpacity>
          ) : (
            <>
              <PrimaryButton
                className='rounded-full bg-[#d94fff]'
                title='Login'
                onPress={navigateToLogin}
              />

              <PrimaryButton
                className='rounded-full border border-white/25 bg-transparent'
                title='Register'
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
