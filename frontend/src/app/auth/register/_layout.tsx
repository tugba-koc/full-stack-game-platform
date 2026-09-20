import RegisterScreen from '@/components/screens/RegisterScreen';
import React from 'react';
import { View } from 'react-native';
import { Brand } from '@/components/partials';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedBackground } from '@/components/partials';

const RegisterLayout = () => {
  return (
    <View className='flex-1 justify-start bg-white pt-10'>
      <AnimatedBackground />
      <View className='px-4'>
        <Brand />
      </View>
      <SafeAreaView className='justify-start'>
        <RegisterScreen />
      </SafeAreaView>
    </View>
  );
};

export default RegisterLayout;
