import { Href, useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../../Buttons/PrimaryButton';
import styles from './Error.styles';
import { Brand } from '@/components/partials';

const ErrorScreen = React.memo(function ErrorScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen}>
      <Brand color="text-gray-500" /> 
      <View style={styles.content}>
        <Text style={styles.title}>Sign-in required</Text>
        <Text style={styles.message}>
          We couldn't verify your account, so this game wasn't recorded. Sign in
          again to continue.
        </Text>
      </View>
      <View style={styles.actions}>
        <PrimaryButton
          title='Sign in'
          onPress={() => router.replace('/auth/login' as Href)}
        />
        <PrimaryButton
          className='bg-gray-400'
          title='Return home'
          onPress={() => router.replace('/')}
        />
      </View>
    </SafeAreaView>
  );
});

export default ErrorScreen;
