import {
  TransactionItem,
  TransactionOrder } from '@/services/get-transactions';
import React from 'react';
import AppText from '@/components/atoms/text/app-text';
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
}: {
  transactions: TransactionItem[];
  order: TransactionOrder;
  onOrderChange: (order: TransactionOrder) => void;
  historyView: 'table' | 'chart';
  isLoading: boolean;
  hasError: boolean;
}) {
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
        <View className='flex-1 items-center justify-center px-6'>
          <AppText className='text-base text-[#d7263d]'>
            Could not refresh transactions.
          </AppText>
        </View>
      ) : historyView === 'table' ? (
        <TransactionsTable transactions={transactions} />
      ) : (
        <ScrollView
          className='flex-1'
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <TransactionsChart transactions={transactions} order={order} />
        </ScrollView>
      )}
    </View>
  );
}
