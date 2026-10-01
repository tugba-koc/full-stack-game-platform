import { AnimatedBackground, Brand } from '@/components/partials';
import ForgotPasswordScreen from '@/components/screens/ForgotPasswordScreen';
import LoginScreen from '@/components/screens/LoginScreen';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgotPasswordLayout = () => {
  return (
    <View className='flex-1 justify-start pt-10'>
      <AnimatedBackground />
      <View className='px-4'>
        <Brand />
      </View>
      <SafeAreaView className='justify-center'>
        <ForgotPasswordScreen />
      </SafeAreaView>
    </View>
  );
};

export default ForgotPasswordLayout;
