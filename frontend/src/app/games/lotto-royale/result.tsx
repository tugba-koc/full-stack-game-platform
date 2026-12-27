import PrimaryButton from '@/components/atoms/buttons/primary-button';
import SecondaryButton from '@/components/atoms/buttons/secondary-button';
import WarningText from '@/components/atoms/text/warning-text';
import {
  parseResponsibleGamingNotice,
  PopupCopy } from '@/helper/responsible-gaming';
import useCheckGameBalance from '@/hooks/use-check-game-balance';
import { getResponsibleGamingNotice } from '@/services/post-transaction';
import * as SecureStore from 'expo-secure-store';
import { useLocalSearchParams,
  useRouter } from 'expo-router';
import AppText from '@/components/atoms/text/app-text';
import React, { useMemo,
  useRef,
  useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './result.styles';

const CURRENCY_SYMBOL = '$';

const GameResult = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { isCheckingBalance, checkGameBalance } = useCheckGameBalance();
  const { transactionId, selectedNumber, gameWinning, responsibleGaming } =
    useLocalSearchParams<{
      transactionId?: string;
      selectedNumber?: string;
      date?: string;
      gameWinning?: string;
      responsibleGaming?: string;
    }>();
  const fallbackNotice = useMemo(() => parseResponsibleGamingNotice(responsibleGaming), [responsibleGaming]);
  const [notice, setNotice] = useState<PopupCopy | null>(null);
  const [noticeDismissed, setNoticeDismissed] = useState(false);
  const [isPreparingNotice, setIsPreparingNotice] = useState(false);
  const preparingNotice = useRef(false);
  const numericGameWinning = Number(gameWinning);
  const hasWon = Number.isFinite(numericGameWinning) && numericGameWinning > 0;

  const handleTryAgain = async () => {
    if (preparingNotice.current) return;
    if (responsibleGaming && !fallbackNotice) {
      Alert.alert('Notice unavailable', 'The notice could not be displayed. Please return to the home screen.');
      return;
    }
    if (fallbackNotice && !noticeDismissed) {
      preparingNotice.current = true;
      setIsPreparingNotice(true);
      try {
        const token = await SecureStore.getItemAsync('token');
        if (!transactionId || !token) {
          throw new Error('Transaction ID or authentication token is missing');
        }
        const response = await getResponsibleGamingNotice(transactionId, token);
        const generated = parseResponsibleGamingNotice(JSON.stringify(response));
        if (!generated) {
          throw new Error('Invalid responsible-gaming notice response');
        }
        setNotice(generated);
      } catch (error) {
        console.error('Failed to prepare responsible-gaming notice:', error);
        setNotice(fallbackNotice);
      } finally {
        preparingNotice.current = false;
        setIsPreparingNotice(false);
      }
      return;
    }
    if (await checkGameBalance()) router.replace('/games/lotto-royale');
  };

  const dismissNotice = () => {
    setNotice(null);
    setNoticeDismissed(true);
  };

  return (
    <SafeAreaView className='flex-1'>
      <Modal
        transparent
        statusBarTranslucent
        visible={notice !== null}
        animationType='fade'
        onRequestClose={dismissNotice}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.noticeCard} accessibilityViewIsModal>
            <AppText style={styles.noticeTitle} accessibilityRole='header'>
              {notice?.title}
            </AppText>
            <WarningText className='text-center text-[#52635e]'>
              {notice?.body}
            </WarningText>
            <Pressable
              accessibilityRole='button'
              onPress={dismissNotice}
              style={styles.dismissButton}
            >
              <AppText style={styles.dismissText}>Dismiss</AppText>
            </Pressable>
          </View>
        </View>
      </Modal>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.eyebrow}>GAME PLATFORM</AppText>
        <View style={styles.result}>
          <AppText style={styles.title}>
            {hasWon ? '🎉 You won!' : 'Better luck next time'}
          </AppText>
          <View style={styles.amountRow}>
            <AppText style={[styles.amount, hasWon && styles.wonColor]}>
              {Number.isFinite(numericGameWinning) ? numericGameWinning : '--'}
            </AppText>
            <AppText style={styles.currency}>{CURRENCY_SYMBOL}</AppText>
          </View>
          <AppText style={styles.description}>
            {hasWon
              ? 'Congratulations, your prize has been added to your balance.'
              : "You didn't win this time. Try again!"}
          </AppText>
          {selectedNumber ? (
            <AppText style={styles.selectedNumber}>
              Your pick:{' '}
              <Text style={[styles.selectedNumberValue, hasWon && styles.wonColor]}>{selectedNumber}</Text>
            </AppText>
          ) : null}
        </View>
        <PrimaryButton
          title={isPreparingNotice
            ? t('games.result.preparingNotice')
            : isCheckingBalance
              ? t('games.result.checkingBalance')
              : t('games.result.tryAgain')}
          className={`w-[50%] m-auto ${hasWon ? 'bg-green-500' : 'bg-red-500'}`}
          onPress={() => void handleTryAgain()}
          loading={isCheckingBalance || isPreparingNotice}
          loadingAppearance='on-color'
        />
        <View style={styles.homeAction}>
          <SecondaryButton
            className='w-[50%] self-center'
            title='Back to Home'
            onPress={() => router.replace('/')}
            disabled={isPreparingNotice}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GameResult;
