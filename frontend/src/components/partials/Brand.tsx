import React from 'react';
import { Link } from 'expo-router';
import { Image, Text, View } from 'react-native';
import Logo from './Logo';

const Brand = ({ color }: { color?: string }) => {
  return (
    <Link href='/'>
      <View className='items-center flex-row gap-2'>
        <Logo />
        <Text
          className={`text-3xl font-black text-center ${color ?? 'text-red-600'}`}
          style={{
            textShadowColor: 'white',
            textShadowOffset: { width: 20, height: 0 },
            textShadowRadius: 30,
            shadowColor: 'white',
            shadowOpacity: 1,
            shadowRadius: 30,
            shadowOffset: { width: 20, height: 20 },
            letterSpacing: 0.1,
          }}
        >
          Gaming Platform
        </Text>
      </View>
    </Link>
  );
};

export default Brand;
