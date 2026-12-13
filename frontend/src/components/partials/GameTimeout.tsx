import PrimaryButton from '@/components/Buttons/PrimaryButton';
import SecondaryButton from '@/components/Buttons/SecondaryButton';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type GameTimeoutProps = {
  onRetry: () => void;
  onExit: () => void;
};

const GameTimeout = ({ onRetry, onExit }: GameTimeoutProps) => {
  const { t } = useTranslation();

  return (
    <View className='flex-1 bg-[#08090b]'>
      <SafeAreaView style={styles.screen}>
        <Text style={styles.eyebrow}>{t('games.timeout.eyebrow')}</Text>
        <Text style={styles.title}>{t('games.timeout.title')}</Text>
        <Text style={styles.message}>{t('games.timeout.message')}</Text>
        <View style={styles.retryButton}>
          <PrimaryButton title={t('games.timeout.tryAgain')} onPress={onRetry} />
          <SecondaryButton
            title={t('games.timeout.backToHome')}
            onPress={onExit}
            style={styles.exitButton}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default GameTimeout;

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: '#08090b',
    flex: 1,
    justifyContent: 'center',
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
    gap: 12,
    maxWidth: 260,
    width: '100%',
  },
  exitButton: {
    marginTop: 4,
  },
});
