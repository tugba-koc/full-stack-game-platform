import {
  TransactionItem,
  TransactionOrder } from '@/services/get-transactions';
import React from 'react';
import { useTranslation } from 'react-i18next';
import AppButton from '@/components/atoms/buttons/app-button';
import AppText from '@/components/atoms/text/app-text';
import ChartPagination from '@/components/molecules/chart-pagination';
import { ActivityIndicator,
  ScrollView,
  View
} from 'react-native';
import DateOrder from './date-order';
import TransactionsChart from './transactions-chart';
import TransactionsTable from './transactions-table';

export default function TransactionHistoryPanel({
  transactions,
  order,
  onOrderChange,
  historyView,
  isLoading,
  hasError,
  page,
  pageSize,
  pageCount,
  onPreviousPage,
  onNextPage,
  totalElements,
  totalWins,
  maxWinning,
  onRetry,
}: {
  transactions: TransactionItem[];
  order: TransactionOrder;
  onOrderChange: (order: TransactionOrder) => void;
  historyView: 'table' | 'chart';
  isLoading: boolean;
  hasError: boolean;
  page: number;
  pageSize: number;
  pageCount: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  totalElements: number;
  totalWins: number;
  maxWinning: number;
  onRetry: () => void;
}) {
  const { t } = useTranslation();
  return (
    <View className='flex-1'>
      <View className='px-6 pt-5'>
        {transactions.length > 0 && (
          <DateOrder order={order} onOrderChange={onOrderChange} />
        )}
      </View>
      {isLoading ? (
        <View className='flex-1 items-center justify-center'>
          <ActivityIndicator size='large' />
        </View>
      ) : hasError ? (
        <View className='flex-1 items-center justify-center gap-4 px-6'>
          <AppText className='text-base text-[#d7263d]'>
            {t('account.transactions.refreshError')}
          </AppText>
          <AppButton variant='secondary' title={t('account.chartPagination.retry')} onPress={onRetry} />
        </View>
      ) : historyView === 'table' ? (
        <TransactionsTable transactions={transactions} />
      ) : (
        <ScrollView
          className='flex-1'
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <TransactionsChart
            transactions={transactions}
            page={page}
            pageSize={pageSize}
            pageCount={pageCount}
            onPreviousPage={onPreviousPage}
            onNextPage={onNextPage}
            totalElements={totalElements}
            totalWins={totalWins}
            maxWinning={maxWinning}
          />
        </ScrollView>
      )}
      {!isLoading && !hasError && historyView === 'table' && (
        <View className='px-6 pb-4'>
          <ChartPagination
            page={page}
            pageCount={pageCount}
            onPrevious={onPreviousPage}
            onNext={onNextPage}
          />
        </View>
      )}
    </View>
  );
}
