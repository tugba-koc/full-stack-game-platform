import {
  useRouter } from 'expo-router';
import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../../atoms/buttons/primary-button';
import styles from './error-screen.styles';
import { Brand } from '@/components/partials';

const ErrorScreen = React.memo(function ErrorScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen}>
      <Brand color='text-gray-500' />
      <View style={styles.content}>
        <AppText style={styles.title}>A problem occurred</AppText>
        <AppText style={styles.message}>
          We couldn&apos;t complete your request, so this game wasn&apos;t recorded.
          Please try again later.
        </AppText>
      </View>
      <View style={styles.actions}>
        <PrimaryButton
          title='Return home'
          onPress={() => router.replace('/')}
        />
      </View>
    </SafeAreaView>
  );
});

export default ErrorScreen;
