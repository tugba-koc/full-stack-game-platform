import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const GameResult = () => {
  const router = useRouter();
  const { transactionId, description, amount, date } =
    useLocalSearchParams<{
      transactionId?: string;
      description?: string;
      amount?: string;
      date?: string;
    }>();
  const numericAmount = Number(amount);

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>GAME PLATFORM</Text>
      <View style={styles.result}>
        <Text style={styles.title}>Transaction recorded</Text>
        <Text style={styles.amount}>
          {Number.isFinite(numericAmount) ? numericAmount : '--'}
        </Text>
        <Text style={styles.description}>
          {description ?? 'Your game selection was recorded.'}
        </Text>
        {date ? (
          <Text style={styles.date}>{new Date(date).toLocaleString()}</Text>
        ) : null}
        {transactionId ? (
          <Text style={styles.transactionId}>ID: {transactionId}</Text>
        ) : null}
      </View>
      <PrimaryButton title='Return to home' onPress={() => router.replace('/')} />
    </ScrollView>
  );
};

export default GameResult;

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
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
    textAlign: 'center',
  },
  amount: {
    color: '#d7263d',
    fontSize: 64,
    fontWeight: '800',
  },
  description: {
    color: '#44403c',
    fontSize: 16,
    textAlign: 'center',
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
});