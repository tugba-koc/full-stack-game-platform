import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { View } from 'react-native';
import styles from './styles/game-timer.styles';

type GameTimerProps = {
  timeLeft: number;
};

const GameTimer = ({ timeLeft }: GameTimerProps) => (
  <View style={styles.timerPanel}>
    <View style={styles.timerHeader}>
      <AppText style={styles.timerEyebrow}>TIME</AppText>
      <AppText style={styles.timerDigits}>{timeLeft}s</AppText>
    </View>
    <View style={styles.progressTrack}>
      <View
        style={[
          styles.progressFill,
          { width: `${timeLeft * 10}%` },
          timeLeft === 0 && styles.progressFillComplete,
        ]}
      />
    </View>
  </View>
);

export default GameTimer;
