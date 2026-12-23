import {
  TransactionItem,
  TransactionOrder } from '@/services/get-transactions';
import { matchFont } from '@shopify/react-native-skia';
import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { CartesianChart,
  Scatter } from 'victory-native';
import { ScrollView,
  useWindowDimensions,
  View
} from 'react-native';
import { createChartPlotStyle } from './styles/chart.styles';

export default function TransactionsChart({
  transactions,
  order,
}: {
  transactions: TransactionItem[];
  order: TransactionOrder;
}) {
  const { width: screenWidth } = useWindowDimensions();
  const chartData = transactions
    .map((transaction, originalIndex) => ({
      date: new Date(transaction.date).getTime(),
      originalIndex,
      prize: transaction.amount,
    }))
    .sort((first, second) => {
      if (!Number.isFinite(first.date)) {
        return Number.isFinite(second.date)
          ? 1
          : first.originalIndex - second.originalIndex;
      }
      if (!Number.isFinite(second.date)) return -1;
      return order === 'desc'
        ? second.date - first.date
        : first.date - second.date;
    })
    .map(({ prize }, index) => ({
      play: index + 1,
      amount: prize > 0 ? prize : 0,
      won: prize > 0,
    }));

  if (chartData.length === 0) {
    return (
      <AppText className='mt-8 px-6 text-base text-[#6c6259]'>
        You have no transactions to chart yet.
      </AppText>
    );
  }

  const chartFont = matchFont({ fontFamily: 'sans-serif', fontSize: 10 });
  const wins = chartData.filter((game) => game.won).length;
  const maxPrize = Math.max(...chartData.map((game) => game.amount), 1);
  const chartWidth = Math.max(screenWidth - 88, chartData.length * 40 + 48);

  return (
    <View className='mx-6 mt-8 rounded-lg border border-[#e8dfd2] bg-white p-5'>
      <AppText className='text-lg font-bold text-[#1f1b17]'>Winnings by game</AppText>
      <AppText className='mt-1 text-sm text-[#6c6259]'>
        {wins} wins from {chartData.length} plays
      </AppText>
      <View className='mt-3 flex-row items-center gap-5'>
        <View className='flex-row items-center gap-2'>
          <View className='h-2.5 w-2.5 rounded-full bg-[#16a34a]' />
          <AppText className='text-xs font-medium text-[#6c6259]'>Won</AppText>
        </View>
        <View className='flex-row items-center gap-2'>
          <View className='h-2.5 w-2.5 rounded-full bg-[#d7263d]' />
          <AppText className='text-xs font-medium text-[#6c6259]'>No win</AppText>
        </View>
      </View>
      <ScrollView
        className='mt-5 h-56'
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <View style={createChartPlotStyle(chartWidth)}>
          <CartesianChart
            data={chartData}
            xKey='play'
            yKeys={['amount']}
            domain={{
              x: [0.5, chartData.length + 0.5],
              y: [-maxPrize * 0.08, maxPrize * 1.15],
            }}
            axisOptions={{
              font: chartFont,
              tickCount: Math.min(chartData.length, 5),
              labelColor: '#6c6259',
              lineColor: '#e8dfd2',
              formatXLabel: (value) => `#${Number(value)}`,
              formatYLabel: (value) =>
                Number(value) < 0 ? '' : Number(value).toFixed(0),
            }}
          >
            {({ points }) => (
              <>
                <Scatter
                  points={points.amount.filter(
                    (_, index) => chartData[index].won,
                  )}
                  color='#16a34a'
                  radius={6}
                />
                <Scatter
                  points={points.amount.filter(
                    (_, index) => !chartData[index].won,
                  )}
                  color='#d7263d'
                  radius={6}
                />
              </>
            )}
          </CartesianChart>
        </View>
      </ScrollView>
    </View>
  );
}
