import PrimaryButton from '@/components/Buttons/PrimaryButton';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type GameTimeoutProps = {
  onRetry: () => void;
};

const GameTimeout = ({ onRetry }: GameTimeoutProps) => {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#08090b' }}>
      <View
        pointerEvents='none'
        style={[
          StyleSheet.absoluteFillObject,
          {
            top: -insets.top,
            bottom: -insets.bottom,
            backgroundColor: '#08090b',
          },
        ]}
      />
      <View className='flex-1 justify-center items-center bg-[#08090b] p-7'>
        <Text style={styles.eyebrow}>ROUND OVER</Text>
        <Text style={styles.title}>Time&apos;s up</Text>
        <Text style={styles.message}>
          You didn&apos;t choose a number in time.
        </Text>
        <View style={styles.retryButton}>
          <PrimaryButton title='Try again' onPress={onRetry} />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default GameTimeout;

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: '#08090b',
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    width: '100%',
  },
  eyebrow: {
    color: '#f4a261',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  title: {
    color: '#fffaf0',
    fontSize: 34,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: '#b8c0c5',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 10,
    marginBottom: 28,
    maxWidth: 280,
    textAlign: 'center',
  },
  retryButton: {
    maxWidth: 260,
    width: '100%',
  },
});
