import LoginScreen from '@/components/screens/login-screen';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedBackground, Brand } from '@/components/partials';

const LoginLayout = () => {
  return (
    <View className='flex-1 justify-start pt-10'>
      <AnimatedBackground />
      <View className='px-4'>
        <Brand href='/(tabs)' />
      </View>
      <SafeAreaView className='justify-start'>
        <LoginScreen />
      </SafeAreaView>
    </View>
  );
};

export default LoginLayout;
