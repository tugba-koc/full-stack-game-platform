import {
  TransactionItem } from '@/services/get-transactions';
import { getBalanceHistory } from '@/helper/balance-history';
import { matchFont } from '@shopify/react-native-skia';
import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { CartesianChart,
  Line } from 'victory-native';
import {
  ActivityIndicator,
  ScrollView,
  useWindowDimensions,
  View
} from 'react-native';
import { createChartPlotStyle } from './styles/chart.styles';

export default function BalanceHistoryChart({
  transactions,
  currentBalance,
  isBalanceLoading,
  isTransactionsLoading,
  hasTransactionsError,
}: {
  transactions: TransactionItem[];
  currentBalance: number | null;
  isBalanceLoading: boolean;
  isTransactionsLoading: boolean;
  hasTransactionsError: boolean;
}) {
  const { width: screenWidth } = useWindowDimensions();
  const balanceData =
    currentBalance === null
      ? []
      : getBalanceHistory(transactions, currentBalance);
  const chartFont = matchFont({ fontFamily: 'sans-serif', fontSize: 10 });
  const chartWidth = Math.max(screenWidth - 88, balanceData.length * 40 + 48);
  const balances = balanceData.map((game) => game.balance);
  const minBalance = balances.length ? Math.min(...balances) : 0;
  const maxBalance = balances.length ? Math.max(...balances) : 0;
  const balancePadding = Math.max((maxBalance - minBalance) * 0.15, 1);

  return (
    <View className='mx-6 mt-6 rounded-lg border border-[#e8dfd2] bg-white p-5'>
      <AppText className='text-lg font-bold text-[#1f1b17]'>Balance history</AppText>
      {isBalanceLoading || isTransactionsLoading ? (
        <View className='mt-4 items-center gap-2'>
          <ActivityIndicator size='large' color='#d7263d' />
          <AppText className='text-sm text-[#6c6259]'>
            Loading balance history...
          </AppText>
        </View>
      ) : currentBalance === null || hasTransactionsError ? (
        <AppText className='mt-4 text-sm text-[#6c6259]'>
          Balance history is unavailable.
        </AppText>
      ) : transactions.length === 0 ? (
        <AppText className='mt-4 text-sm text-[#6c6259]'>
          No plays recorded yet.
        </AppText>
      ) : (
        <ScrollView
          className='mt-4 h-56'
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View style={createChartPlotStyle(chartWidth)}>
            <CartesianChart
              data={balanceData}
              xKey='play'
              yKeys={['balance']}
              domain={{
                x: [-0.5, balanceData.length - 0.5],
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
