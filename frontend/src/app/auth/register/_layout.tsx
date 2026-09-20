import RegisterScreen from '@/components/screens/RegisterScreen';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from '../../../../.expo/types/router';

const RegisterLayout = () => {
  return (
    <View className='flex-1 justify-start bg-white pt-10'>
      <Link href='/'>
        <View className='items-center flex-row gap-0 px-4 border-b border-slate-200 py-1'>
          <Image
            source={require('@/assets/images/splash-image.jpg')}
            className='w-20 h-20'
            resizeMode='contain'
          />
          <Text className='text-2xl font-bold text-center text-red-400'>
            Gaming Platform
          </Text>
        </View>
      </Link>
      <SafeAreaView className='justify-start bg-white'>
        <RegisterScreen />
      </SafeAreaView>
    </View>
  );
};

export default RegisterLayout;
