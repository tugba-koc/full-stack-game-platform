import LoginScreen from '@/components/screens/LoginScreen';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginLayout = () => {
  return (
    <SafeAreaView className='flex-1 justify-center bg-white'>
      <LoginScreen />
    </SafeAreaView>
  );
};

export default LoginLayout;
