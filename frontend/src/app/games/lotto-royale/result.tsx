import PrimaryButton from '@/components/atoms/buttons/PrimaryButton';
import SecondaryButton from '@/components/atoms/buttons/SecondaryButton';
import WarningText from '@/components/atoms/text/WarningText';
import {
  parseResponsibleGamingNotice,
  PopupCopy } from '@/helper/responsibleGaming';
import useCheckGameBalance from '@/hooks/useCheckGameBalance';
import { getResponsibleGamingNotice } from '@/services/postTransaction';
import * as SecureStore from 'expo-secure-store';
import { useLocalSearchParams,
  useRouter } from 'expo-router';
import AppText from '@/components/atoms/text/AppText';
import React, { useMemo,
  useRef,
  useState } from 'react';
import { Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';

const GameResult = () => {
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
    <View className='flex-1'>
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
          <AppText style={[styles.amount, hasWon && styles.amountWon]}>
            {Number.isFinite(numericGameWinning) ? numericGameWinning : '--'}
          </AppText>
          <AppText style={styles.description}>
            {hasWon
              ? 'Congratulations, your prize has been added to your balance.'
              : "You didn't win this time. Try again!"}
          </AppText>
          {selectedNumber ? (
            <AppText style={styles.selectedNumber}>
              Your pick:{' '}
              <AppText style={styles.selectedNumberValue}>{selectedNumber}</AppText>
            </AppText>
          ) : null}
        </View>
        <PrimaryButton
          title={isPreparingNotice ? 'Preparing notice...' : 'Try Again'}
          className={`w-[50%] m-auto ${hasWon ? 'bg-green-500' : 'bg-red-500'}`}
          onPress={() => void handleTryAgain()}
          disabled={isCheckingBalance || isPreparingNotice}
        />
        <SecondaryButton
          className='w-[50%] m-auto'
          title='Back to Home'
          onPress={() => router.replace('/')}
          disabled={isPreparingNotice}
        />
      </ScrollView>
    </View>
  );
};

export default GameResult;

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 40,
  },
  eyebrow: {
    color: '#57534e',
    fontSize: 12,
    fontWeight: '700',
  },
  result: {
    alignItems: 'center',
    alignSelf: 'center',
    gap: 16,
    maxWidth: 440,
    width: '100%',
  },
  title: {
    color: '#292524',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  amount: {
    color: '#d7263d',
    fontSize: 72,
    fontWeight: '800',
    lineHeight: 80,
  },
  amountWon: {
    color: '#16a34a',
  },
  description: {
    color: '#44403c',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  selectedNumber: {
    color: '#292524',
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    textAlign: 'center',
  },
  selectedNumberValue: {
    color: '#d7263d',
    fontWeight: '800',
  },
  date: {
    color: '#78716c',
    fontSize: 14,
  },
  transactionId: {
    color: '#78716c',
    fontSize: 12,
    textAlign: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  noticeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    maxWidth: 440,
    width: '100%',
    gap: 16,
  },
  noticeTitle: {
    color: '#292524',
    fontSize: 22,
    fontWeight: '700',
  },
  noticeBody: {
    color: '#44403c',
    fontSize: 16,
    lineHeight: 24,
  },
  dismissButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#292524',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  dismissText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
