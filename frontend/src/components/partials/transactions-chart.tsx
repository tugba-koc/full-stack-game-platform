import { TransactionItem } from '@/services/get-transactions';
import { matchFont } from '@shopify/react-native-skia';
import React, { useMemo } from 'react';
import AppText from '@/components/atoms/text/app-text';
import ChartPagination from '@/components/molecules/chart-pagination';
import { CartesianChart,
  Scatter } from 'victory-native';
import { ScrollView,
  useWindowDimensions,
  View
} from 'react-native';
import { createChartPlotStyle } from './styles/chart.styles';

const MARKER_RADIUS = 6;
const MARKER_PADDING = MARKER_RADIUS * 2;

export default function TransactionsChart({
  transactions,
  page,
  pageSize,
  pageCount,
  onPreviousPage,
  onNextPage,
  totalElements,
  totalWins,
  maxWinning,
}: {
  transactions: TransactionItem[];
  page: number;
  pageSize: number;
  pageCount: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  totalElements: number;
  totalWins: number;
  maxWinning: number;
}) {
  const { width: screenWidth } = useWindowDimensions();
  const startIndex = page * pageSize;
  const chartData = useMemo(
    () => transactions.map((transaction, index) => ({
      play: startIndex + index + 1,
      amount: transaction.amount > 0 ? transaction.amount : 0,
      won: transaction.amount > 0,
    })),
    [transactions, startIndex],
  );

  if (chartData.length === 0) {
    return (
      <AppText className='mt-8 px-6 text-base text-[#6c6259]'>
        You have no transactions to chart yet.
      </AppText>
    );
  }

  const chartFont = matchFont({ fontFamily: 'sans-serif', fontSize: 10 });
  const chartWidth = Math.max(screenWidth - 88, 1);
  const maxPrize = Math.max(maxWinning, 1);

  return (
    <View className='mx-6 mt-8 rounded-lg border border-[#e8dfd2] bg-white p-5'>
      <AppText className='text-lg font-bold text-[#1f1b17]'>Winnings by game</AppText>
      <AppText className='mt-1 text-sm text-[#6c6259]'>
        {totalWins} wins from {totalElements} plays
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
              x: [startIndex + 0.5, startIndex + chartData.length + 0.5],
              y: [-maxPrize * 0.08, maxPrize * 1.15],
            }}
            domainPadding={MARKER_PADDING}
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
                  radius={MARKER_RADIUS}
                />
                <Scatter
                  points={points.amount.filter(
                    (_, index) => !chartData[index].won,
                  )}
                  color='#d7263d'
                  radius={MARKER_RADIUS}
                />
              </>
            )}
          </CartesianChart>
        </View>
      </ScrollView>
      <ChartPagination
        page={page}
        pageCount={pageCount}
        onPrevious={onPreviousPage}
        onNext={onNextPage}
      />
    </View>
  );
}
