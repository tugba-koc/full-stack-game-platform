import PrimaryButton from '@/components/atoms/buttons/primary-button';
import SecondaryButton from '@/components/atoms/buttons/secondary-button';
import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles/game-timeout.styles';

type GameTimeoutProps = {
  onRetry: () => void;
  onExit: () => void;
};

const GameTimeout = ({ onRetry, onExit }: GameTimeoutProps) => {
  const { t } = useTranslation();

  return (
    <View className='flex-1 bg-[#08090b]'>
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.main}>
            <AppText style={styles.eyebrow}>{t('games.timeout.eyebrow')}</AppText>
            <AppText style={styles.title}>{t('games.timeout.title')}</AppText>
            <AppText style={styles.message}>{t('games.timeout.message')}</AppText>
            <View style={styles.retryButton}>
              <PrimaryButton title={t('games.timeout.tryAgain')} onPress={onRetry} />
            </View>
          </View>
          <View style={styles.homeAction}>
            <SecondaryButton title={t('games.timeout.backToHome')} onPress={onExit} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default GameTimeout;
