import { Link } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';
export default function Logo() {
  return (
    <Link href='/'>
      <Image
        source={require('@/assets/images/splash-image.jpg')}
        className='w-20 h-20 rounded-full'
        resizeMode='contain'
      />
    </Link>
  );
}
