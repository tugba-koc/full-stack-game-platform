import { TransactionItem } from '@/services/getTransactions';
import React from 'react';
import { FlatList, Text, View } from 'react-native';

export default function TransactionsTable({
  transactions,
}: {
  transactions: TransactionItem[];
}) {
  return (
    <FlatList
      className='mt-8'
      contentContainerClassName='px-6 pb-10'
      data={transactions}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View>
          <Text className='text-2xl font-black text-[#1f1b17]'>
            Transactions
          </Text>
          <View className='flex-row bg-[#f1ece3] px-4 py-3'>
            <Text className='flex-[2] text-xs font-bold uppercase tracking-[1px] text-[#6c6259]'>
              Game
            </Text>
            <Text className='flex-[2] text-xs font-bold uppercase tracking-[1px] text-[#6c6259]'>
              Date
            </Text>
            <Text className='flex-1 text-right text-xs font-bold uppercase tracking-[1px] text-[#6c6259]'>
              Amount
            </Text>
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text className='mt-4 text-base text-[#6c6259]'>
          You have no transactions yet.
        </Text>
      }
      renderItem={({ item, index }) => {
        const hasWon = item.amount > 0;

        return (
          <View
            className={`flex-row items-center px-4 py-4 ${
              index !== transactions.length - 1
                ? 'border-b border-[#f1ece3]'
                : ''
            }`}
          >
            <Text
              className='flex-[2] text-sm font-semibold text-[#1f1b17]'
              numberOfLines={1}
            >
              {item.description}
            </Text>
            <Text className='flex-[2] text-sm text-[#6c6259]'>
              {new Date(item.date).toLocaleDateString()}
            </Text>
            <Text
              className={`flex-1 text-right text-sm font-bold ${
                hasWon ? 'text-[#16a34a]' : 'text-[#d7263d]'
              }`}
            >
              {hasWon ? '+' : ''}
              {item.amount}
            </Text>
          </View>
        );
      }}
      ListFooterComponent={<View className='h-4' />}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[0]}
      style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}
      ListHeaderComponentStyle={{ backgroundColor: '#f6efe5' }}
      ItemSeparatorComponent={() => <View className='h-px bg-[#f1ece3]' />}
    />
  );
}
