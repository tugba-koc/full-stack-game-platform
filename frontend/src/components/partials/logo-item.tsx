import React from 'react';
import { Image } from 'react-native';
export default function Logo() {
  return (
    <Image
      source={require('@/assets/images/splash-image.jpg')}
      className='w-20 h-20 rounded-full'
      resizeMode='contain'
    />
  );
}
