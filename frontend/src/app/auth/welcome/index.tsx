import React from 'react';
import WelcomeScreen from '@/components/screens/welcome-screen';
import { View } from 'react-native';

const WelcomeRoute = () => {
  return (
    <View className='flex-1'>
      <WelcomeScreen />
    </View>
  );
};

export default WelcomeRoute;
