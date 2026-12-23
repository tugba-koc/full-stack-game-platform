import { AnimatedBackground, Brand } from '@/components/partials';
import ForgotPasswordScreen from '@/components/screens/forgot-password-screen';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgotPasswordLayout = () => {
  return (
    <View className='flex-1 justify-start pt-10'>
      <AnimatedBackground />
      <View className='px-4'>
        <Brand href='/(tabs)' />
      </View>
      <SafeAreaView className='justify-center'>
        <ForgotPasswordScreen />
      </SafeAreaView>
    </View>
  );
};

export default ForgotPasswordLayout;
