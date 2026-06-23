import ForgotPasswordScreen from '@/components/screens/ForgotPasswordScreen';
import LoginScreen from '@/components/screens/LoginScreen';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgotPasswordLayout = () => {
  return (
    <SafeAreaView  className='flex-1 justify-center bg-white'>
      <ForgotPasswordScreen />
    </SafeAreaView>
  );
};

export default ForgotPasswordLayout;
