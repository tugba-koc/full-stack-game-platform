import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { TIME_LIMIT } from '@/components/constants';
import {
  GameSelectionLoading,
  GameTimeout,
  GameTimer,
} from '@/components/partials';
import usePostTransaction from '@/hooks/usePostTransaction';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import styles from './styles';
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

const createGameOptions = () => {
  const options = new Set<number>();

  while (options.size < 3) {
    options.add(Math.floor(Math.random() * 100) + 1);
  }

  return [...options];
};

const Games = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [options, setOptions] = useState(createGameOptions);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const { isLoading, postGameTransaction } = usePostTransaction();

  useEffect(() => {
    if (timeLeft === 0) return;

    const timeout = setTimeout(
      () => setTimeLeft((seconds) => seconds - 1),
      1000,
    );
    return () => clearTimeout(timeout);
  }, [selectedIndex, timeLeft]);

  const handleTryAgain = () => {
    setOptions(createGameOptions());
    setSelectedIndex(null);
    setTimeLeft(TIME_LIMIT);
  };

  const handleSelect = async (index: number) => {
    setSelectedIndex(index);

    try {
      const response = await postGameTransaction({options[index], id});

      if (response) {
        router.push({
          pathname: '/games/[id]/result',
          params: {
            id,
            transactionId: response.id,
            description: response.description,
            amount: String(response.amount),
            date: response.date,
          },
        } as unknown as Href);
      }
    } catch (error) {
      console.error('Failed to post transaction:', error);
    }
  };

  if (timeLeft === 0 && selectedIndex === null) {
    return <GameTimeout onRetry={handleTryAgain} />;
  }

  if (selectedIndex !== null) {
    return (
      <GameSelectionLoading
        number={options[selectedIndex]}
        isLoading={isLoading}
      />
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.gameContent}>
        <GameTimer timeLeft={timeLeft} />

        <Text style={styles.prompt}>Choose a number</Text>
        {options.map((number, index) => (
          <View
            key={number}
            style={[
              styles.optionFrame,
              selectedIndex === index && styles.selectedOptionFrame,
            ]}
          >
            <View style={styles.ballShadow}>
              <PrimaryButton
                className='h-24 w-24'
                title={String(number)}
                onPress={() => handleSelect(index)}
              />
            </View>
          </View>
        ))}
        {selectedIndex !== null && (
          <Text style={styles.selectionText}>
            Your choice: {options[selectedIndex]}
          </Text>
        )}
      </View>
    </ScrollView>
  );
};

export default Games;
