import AppButton from '@/components/atoms/buttons/app-button';
import {
  TIME_LIMIT } from '@/components/constants';
import {
  GameSelectionLoading,
  GameTimeout,
  GameTimer,
  } from '@/components/partials';
import usePostTransaction from '@/hooks/use-post-transaction';
import axios from 'axios';
import { Href,
  useRouter } from 'expo-router';
import styles from './styles';
import AppText from '@/components/atoms/text/app-text';
import React, { useEffect,
  useRef,
  useState } from 'react';
import { ScrollView,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GAME_ID = process.env.EXPO_PUBLIC_LOTTO_ROYALE_GAME_ID || '';
const MIN_RESULT_DELAY_MS = 2000;

const createGameOptions = () => {
  const options = new Set<number>();

  while (options.size < 3) {
    options.add(Math.floor(Math.random() * 100) + 1);
  }

  return [...options];
};

const Games = () => {
  const router = useRouter();
  const [options, setOptions] = useState(createGameOptions);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const deadlineRef = useRef(Date.now() + TIME_LIMIT * 1000);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);
  const { postGameTransaction } = usePostTransaction();

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (resultTimerRef.current !== null) clearTimeout(resultTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (timeLeft === 0 || selectedIndex !== null) return;

    // Count down from a fixed deadline so a busy JS thread cannot stretch ticks.
    const interval = setInterval(() => {
      const remaining = Math.ceil((deadlineRef.current - Date.now()) / 1000);
      setTimeLeft(Math.max(0, remaining));
      if (remaining <= 0) clearInterval(interval);
    }, 250);
    return () => clearInterval(interval);
  }, [selectedIndex, timeLeft]);

  const handleTryAgain = () => {
    setOptions(createGameOptions());
    setSelectedIndex(null);
    deadlineRef.current = Date.now() + TIME_LIMIT * 1000;
    setTimeLeft(TIME_LIMIT);
  };

  const handleSelect = async (index: number) => {
    const selectedAt = Date.now();
    setSelectedIndex(index);

    try {
      const response = await postGameTransaction(options[index], GAME_ID);

      if (response && isMountedRef.current) {
        const remainingDelay = Math.max(0, MIN_RESULT_DELAY_MS - (Date.now() - selectedAt));
        if (remainingDelay > 0) {
          await new Promise<void>((resolve) => {
            resultTimerRef.current = setTimeout(resolve, remainingDelay);
          });
          resultTimerRef.current = null;
        }
        if (!isMountedRef.current) return;
        router.replace({
          pathname: '/games/lotto-royale/result',
          params: {
            transactionId: response.id,
            selectedNumber: String(options[index]),
            date: response.date,
            gameWinning: Number(response.gameWinning),
            responsibleGaming: response.responsibleGaming
              ? JSON.stringify(response.responsibleGaming)
              : undefined,
          },
        } as unknown as Href);
      }
    } catch (error: unknown) {
      console.error('Failed to post transaction:', error);
      if (isMountedRef.current && (!axios.isAxiosError(error) || error.response?.status !== 401)) {
        router.replace('/error' as unknown as Href);
      }
    }
  };

  if (timeLeft === 0 && selectedIndex === null) {
    return (
      <GameTimeout
        onRetry={handleTryAgain}
        onExit={() => router.dismissAll()}
      />
    );
  }

  if (selectedIndex !== null) {
    return (
      <SafeAreaView className='flex-1'>
        <GameSelectionLoading number={options[selectedIndex]} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className='flex-1'>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gameContent}>
          <GameTimer timeLeft={timeLeft} />

          <AppText style={styles.prompt}>Choose a number</AppText>
          {options.map((number, index) => (
            <View
              key={number}
              style={[
                styles.optionFrame,
                selectedIndex === index && styles.selectedOptionFrame,
              ]}
            >
              <View style={styles.ballShadow}>
                <AppButton
                  variant='game'
                  accessibilityRole='button'
                  className='h-24 w-24'
                  title={String(number)}
                  onPress={() => handleSelect(index)}
                />
              </View>
            </View>
          ))}
          {selectedIndex !== null && (
            <AppText style={styles.selectionText}>
              Your choice: {options[selectedIndex]}
            </AppText>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Games;
