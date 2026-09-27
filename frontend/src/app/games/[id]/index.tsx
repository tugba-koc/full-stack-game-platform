import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { TIME_LIMIT } from '@/components/constants';
import {
  GameSelectionLoading,
  GameTimeout,
  GameTimer,
} from '@/components/partials';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const createGameOptions = () => {
  const options = new Set<number>();

  while (options.size < 3) {
    options.add(Math.floor(Math.random() * 100) + 1);
  }

  return [...options];
};

const Games = () => {
  const [options, setOptions] = useState(createGameOptions);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [isLoading, setIsLoading] = useState(false);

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
    setIsLoading(false);
  };

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    setIsLoading(true);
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
  );
};

export default Games;

const styles = StyleSheet.create({
  gameContent: {
    alignItems: 'center',
    gap: 18,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 32,
    width: '100%',
  },
  prompt: {
    color: '#292524',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    backgroundColor: '#f6efe5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderRadius: 8,
  },
  optionFrame: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 999,
    borderWidth: 2,
    height: 108,
    justifyContent: 'center',
    width: 108,
  },
  ballShadow: {
    borderRadius: 48,
    elevation: 6,
    shadowColor: '#7f1d1d',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  selectedOptionFrame: {
    borderColor: '#15803d',
  },
  selectionText: {
    color: '#166534',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
  },
});
