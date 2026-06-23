import RegisterScreen from '@/components/screens/RegisterScreen';
import React from 'react';
import { Image, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RegisterLayout = () => {
  return (
    <SafeAreaView className='flex-1 justify-center bg-white'>
      <View className='items-center mb-2'>
        <Image
          source={require('@/assets/images/splash-image.jpg')}
          className='w-100 h-150'
          resizeMode='contain'
        />
      </View>
      <RegisterScreen />
    </SafeAreaView>
  );
};

export default RegisterLayout;
