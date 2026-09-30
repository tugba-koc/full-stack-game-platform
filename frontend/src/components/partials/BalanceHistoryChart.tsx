import { TransactionItem } from '@/services/getTransactions';
import { matchFont } from '@shopify/react-native-skia';
import React from 'react';
import { CartesianChart, Line } from 'victory-native';
import { ScrollView, Text, useWindowDimensions, View } from 'react-native';

export default function BalanceHistoryChart({
  transactions,
  currentBalance,
  isBalanceLoading,
}: {
  transactions: TransactionItem[];
  currentBalance: number | null;
  isBalanceLoading: boolean;
}) {
  const { width: screenWidth } = useWindowDimensions();
  const orderedTransactions = transactions
    .map((transaction, originalIndex) => ({
      date: new Date(transaction.date).getTime(),
      originalIndex,
      prize: transaction.amount,
      fee: transaction.description === 'lotto-royale' ? 5 : 1,
    }))
    .sort((first, second) => {
      if (!Number.isFinite(first.date)) {
        return Number.isFinite(second.date)
          ? 1
          : first.originalIndex - second.originalIndex;
      }
      if (!Number.isFinite(second.date)) return -1;
      return first.date - second.date;
    })
    .map(({ prize, fee }, index) => ({
      play: index + 1,
      netChange: prize - fee,
    }));

  const chartFont = matchFont({ fontFamily: 'sans-serif', fontSize: 10 });
  const chartWidth = Math.max(
    screenWidth - 88,
    orderedTransactions.length * 40 + 48,
  );
  const netChangeTotal = orderedTransactions.reduce(
    (total, game) => total + game.netChange,
    0,
  );
  let runningBalance = (currentBalance ?? 0) - netChangeTotal;
  const balanceData = orderedTransactions.map(({ play, netChange }) => {
    runningBalance += netChange;
    return { play, balance: runningBalance };
  });

  const minBalance = Math.min(...balanceData.map((game) => game.balance), 0);
  const maxBalance = Math.max(...balanceData.map((game) => game.balance), 0);
  const balancePadding = Math.max((maxBalance - minBalance) * 0.15, 1);

  return (
    <View className='mx-6 mt-6 rounded-lg border border-[#e8dfd2] bg-white p-5'>
      <Text className='text-lg font-bold text-[#1f1b17]'>Balance history</Text>
      <Text className='mt-1 text-sm text-[#6c6259]'>
        Balance after each game
      </Text>
      {isBalanceLoading ? (
        <Text className='mt-4 text-sm text-[#6c6259]'>
          Loading balance history...
        </Text>
      ) : currentBalance === null ? (
        <Text className='mt-4 text-sm text-[#6c6259]'>
          Balance history is unavailable.
        </Text>
      ) : balanceData.length === 0 ? (
        <Text className='mt-4 text-sm text-[#6c6259]'>
          No plays recorded yet.
        </Text>
      ) : (
        <ScrollView
          className='mt-4 h-56'
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View style={{ width: chartWidth, height: 224 }}>
            <CartesianChart
              data={balanceData}
              xKey='play'
              yKeys={['balance']}
              domain={{
                x: [0.5, balanceData.length + 0.5],
                y: [minBalance - balancePadding, maxBalance + balancePadding],
              }}
              axisOptions={{
                font: chartFont,
                tickCount: Math.min(balanceData.length, 5),
                labelColor: '#6c6259',
                lineColor: '#e8dfd2',
                formatXLabel: (value) => `#${Number(value)}`,
                formatYLabel: (value) => Number(value).toFixed(0),
              }}
            >
              {({ points }) => (
                <Line points={points.balance} color='#2563eb' strokeWidth={3} />
              )}
            </CartesianChart>
          </View>
        </ScrollView>
      )}
    </View>
  );
}
