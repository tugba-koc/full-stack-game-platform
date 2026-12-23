import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import WelcomeScreen from '@/components/screens/WelcomeScreen';

const WelcomeRoute = () => {
  return (
    <SafeAreaView className='flex-1 justify-center bg-white'>
      <WelcomeScreen />
    </SafeAreaView>
  );
};

export default WelcomeRoute;
