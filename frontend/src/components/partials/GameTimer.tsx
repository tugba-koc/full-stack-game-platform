import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type GameTimerProps = {
  timeLeft: number;
};

const GameTimer = ({ timeLeft }: GameTimerProps) => (
  <View style={styles.timerPanel}>
    <View style={styles.timerHeader}>
      <Text style={styles.timerEyebrow}>TIME</Text>
      <Text style={styles.timerDigits}>{timeLeft}s</Text>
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

const styles = StyleSheet.create({
  timerPanel: {
    width: '100%',
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginBottom: 2,
  },
  timerHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  timerEyebrow: {
    color: '#78716c',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  timerDigits: {
    color: '#44403c',
    fontSize: 16,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
  },
  progressTrack: {
    backgroundColor: '#ded8cf',
    borderRadius: 4,
    height: 3,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: '#e76f51',
    borderRadius: 4,
    height: '100%',
  },
  progressFillComplete: {
    backgroundColor: '#e76f51',
  },
});
