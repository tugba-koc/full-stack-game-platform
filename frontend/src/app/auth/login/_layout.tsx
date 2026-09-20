import LoginScreen from '@/components/screens/LoginScreen';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { AnimatedBackground, Brand } from '@/components/partials';

const LoginLayout = () => {
  return (
    <View className='flex-1 justify-start pt-10'>
      <AnimatedBackground />
      <View className='px-4'>
        <Brand />
      </View>
      <SafeAreaView className='justify-start'>
        <LoginScreen />
      </SafeAreaView>
    </View>
  );
};

export default LoginLayout;
