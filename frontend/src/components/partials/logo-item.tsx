import React from 'react';
import { Image } from 'react-native';
export default function Logo({ size = 'default' }: { size?: 'default' | 'compact' }) {
  return (
    <Image
      source={require('@/assets/images/splash-image.jpg')}
      className={size === 'compact' ? 'h-16 w-16 rounded-full' : 'h-20 w-20 rounded-full'}
      resizeMode='contain'
    />
  );
}
