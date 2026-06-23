import React from 'react';
import WelcomeScreen from '@/components/screens/WelcomeScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeLayout = () => {
  return (
    <SafeAreaView className='flex-1 justify-center bg-white'>
      <WelcomeScreen />
    </SafeAreaView>
  );
};

export default WelcomeLayout;
