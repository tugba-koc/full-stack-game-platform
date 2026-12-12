import React from 'react';
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { homeCopy } from '@/components/constants';
import Logo from './Logo';

const Brand = ({ color }: { color?: string }) => {
  return (
    <Link href='/'>
      <View className='items-center flex-row gap-2'>
        <Logo />
        <Text
          className={`text-3xl font-black text-center ${color ?? 'text-red-600'}`}
          style={styles.name}
        >
          {homeCopy.brand}
        </Text>
      </View>
    </Link>
  );
};

export default Brand;

const styles = StyleSheet.create({
  name: {
    letterSpacing: 0.1,
    shadowColor: 'white',
    shadowOffset: { width: 20, height: 20 },
    shadowOpacity: 1,
    shadowRadius: 30,
    textShadowColor: 'white',
    textShadowOffset: { width: 20, height: 0 },
    textShadowRadius: 30,
  },
});
