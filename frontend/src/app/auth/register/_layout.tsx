import RegisterScreen from '@/components/screens/register-screen';
import React from 'react';
import { View } from 'react-native';
import { AnimatedBackground, Brand } from '@/components/partials';
import { SafeAreaView } from 'react-native-safe-area-context';

const RegisterLayout = () => {
  return (
    <View className='flex-1 justify-start bg-white pt-10'>
      <AnimatedBackground />
      <View className='px-4'>
        <Brand href='/(tabs)' />
      </View>
      <SafeAreaView className='justify-start'>
        <RegisterScreen />
      </SafeAreaView>
    </View>
  );
};

export default RegisterLayout;
