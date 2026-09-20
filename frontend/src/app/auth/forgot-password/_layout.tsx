import ForgotPasswordScreen from '@/components/screens/ForgotPasswordScreen';
import LoginScreen from '@/components/screens/LoginScreen';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgotPasswordLayout = () => {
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
      <SafeAreaView className='justify-center bg-white'>
        <ForgotPasswordScreen />
      </SafeAreaView>
    </View>
  );
};

export default ForgotPasswordLayout;
