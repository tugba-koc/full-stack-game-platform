import {
  useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import AppText from '@/components/atoms/text/app-text';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../../atoms/buttons/primary-button';
import styles from './error-screen.styles';
import { Brand } from '@/components/partials';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colorTokens } from '@/theme/tokens';

const ERROR_ICON_SIZE = 48;

const ErrorScreen = React.memo(function ErrorScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.screen}>
      <Brand color='text-gray-500' />
      <View style={styles.content}>
        <AppText style={styles.title}>A problem occurred</AppText>
        <AppText style={styles.message}>
          We couldn&apos;t complete your request, so this game wasn&apos;t recorded.
          Please try again later.
        </AppText>
        <Ionicons
          name='sad-outline'
          size={ERROR_ICON_SIZE}
          color={colorTokens.mutedInk}
          style={styles.icon}
          accessible={false}
          importantForAccessibility='no'
        />
      </View>
      <View style={styles.actions}>
        <PrimaryButton
          title={t('error.backToHome')}
          onPress={() => router.replace('/')}
        />
      </View>
    </SafeAreaView>
  );
});

export default ErrorScreen;
