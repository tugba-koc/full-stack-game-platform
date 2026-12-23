import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

export default function AnimatedBackground() {
  const animatedBackground = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedBackground, {
          toValue: 1,
          duration: 8000,
          useNativeDriver: false,
        }),
        Animated.timing(animatedBackground, {
          toValue: 0,
          duration: 8000,
          useNativeDriver: false,
        }),
      ]),
    ).start();
  }, [animatedBackground]);

  const backgroundColor = animatedBackground.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['#f6efe5', '#ffd8c7', '#f4d9ff', '#cfe8ff', '#fbe7a6'],
  });

  return (
    <>
      <Animated.View
        pointerEvents='none'
        style={[StyleSheet.absoluteFillObject, { backgroundColor }]}
      />
      <View className='absolute -left-10 top-0 h-48 w-48 rounded-full bg-[#d94fff] opacity-70' />
      <View className='absolute right-[-36px] top-28 h-40 w-40 rounded-full bg-[#141bff] opacity-60' />
    </>
  );
}
