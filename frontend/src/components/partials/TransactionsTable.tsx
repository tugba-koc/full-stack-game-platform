import { TransactionItem } from '@/services/getTransactions';
import React from 'react';
import { Text, View } from 'react-native';

export default function TransactionsTable({
  transactions,
}: {
  transactions: TransactionItem[];
}) {
  if (transactions.length === 0) {
    return (
      <View className='mt-8 px-6'>
        <Text className='text-2xl font-black text-[#1f1b17]'>Transactions</Text>
        <Text className='mt-4 text-base text-[#6c6259]'>
          You have no transactions yet.
        </Text>
      </View>
    );
  }

  return (
    <View className='mt-8 px-6'>
      <Text className='text-2xl font-black text-[#1f1b17]'>Transactions</Text>

      <View className='mt-4 overflow-hidden rounded-[24px] bg-white'>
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

        {transactions.map((item, index) => {
          const hasWon = item.amount > 0;

          return (
            <View
              key={item.id}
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
        })}
      </View>
    </View>
  );
}
