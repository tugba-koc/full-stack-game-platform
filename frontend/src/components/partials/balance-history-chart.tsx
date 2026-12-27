import {
  TransactionItem } from '@/services/get-transactions';
import { getBalanceHistory } from '@/helper/balance-history';
import { matchFont } from '@shopify/react-native-skia';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import AppButton from '@/components/atoms/buttons/app-button';
import AppText from '@/components/atoms/text/app-text';
import ChartPagination from '@/components/molecules/chart-pagination';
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
  subsequentNetChange,
  page,
  pageSize,
  pageCount,
  onPreviousPage,
  onNextPage,
  onRetry,
}: {
  transactions: TransactionItem[];
  currentBalance: number | null;
  isBalanceLoading: boolean;
  isTransactionsLoading: boolean;
  hasTransactionsError: boolean;
  subsequentNetChange: number | null;
  page: number;
  pageSize: number;
  pageCount: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  onRetry: () => void;
}) {
  const { t } = useTranslation();
  const { width: screenWidth } = useWindowDimensions();
  const startIndex = page * pageSize;
  const endIndex = startIndex + transactions.length;
  const balanceData = useMemo(
    () => currentBalance === null || subsequentNetChange === null
      ? []
      : getBalanceHistory(transactions, currentBalance - subsequentNetChange)
          .map((item) => ({ ...item, play: item.play + startIndex })),
    [transactions, currentBalance, subsequentNetChange, startIndex],
  );
  const chartFont = useMemo(() => matchFont({ fontFamily: 'sans-serif', fontSize: 10 }), []);
  const chartWidth = Math.max(screenWidth - 88, 1);
  const { minBalance, maxBalance } = useMemo(() => {
    if (balanceData.length === 0) return { minBalance: 0, maxBalance: 0 };
    let minimum = Infinity;
    let maximum = -Infinity;
    for (const item of balanceData) {
      minimum = Math.min(minimum, item.balance);
      maximum = Math.max(maximum, item.balance);
    }
    return { minBalance: minimum, maxBalance: maximum };
  }, [balanceData]);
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
      ) : currentBalance === null || subsequentNetChange === null || hasTransactionsError ? (
        <View className='mt-4 items-start gap-3'>
          <AppText className='text-sm text-[#6c6259]'>
            Balance history is unavailable.
          </AppText>
          {hasTransactionsError && (
            <AppButton variant='secondary' title={t('account.chartPagination.retry')} onPress={onRetry} />
          )}
        </View>
      ) : transactions.length === 0 ? (
        <AppText className='mt-4 text-sm text-[#6c6259]'>
          No plays recorded yet.
        </AppText>
      ) : (
        <>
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
                  x: [startIndex - 0.5, endIndex + 0.5],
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
          <ChartPagination
            page={page}
            pageCount={pageCount}
            onPrevious={onPreviousPage}
            onNext={onNextPage}
          />
        </>
      )}
    </View>
  );
}
