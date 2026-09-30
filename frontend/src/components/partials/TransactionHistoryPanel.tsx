import { TransactionItem } from '@/services/getTransactions';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import TransactionsChart from './TransactionsChart';
import TransactionsTable from './TransactionsTable';

export default function TransactionHistoryPanel({
  transactions,
}: {
  transactions: TransactionItem[];
}) {
  const [historyView, setHistoryView] = useState<'table' | 'chart'>('table');

  return (
    <View className='flex-1'>
      <View className='px-6 pt-5'>
        <View
          className='w-52 flex-row rounded-md bg-[#eee7dc] p-1'
          accessibilityRole='tablist'
        >
          {(['table', 'chart'] as const).map((view) => {
            const isSelected = historyView === view;

            return (
              <Pressable
                key={view}
                accessibilityRole='tab'
                accessibilityState={{ selected: isSelected }}
                className={`flex-1 items-center rounded-md py-2 ${
                  isSelected ? 'bg-white' : ''
                }`}
                onPress={() => setHistoryView(view)}
              >
                <Text
                  className={`text-sm font-bold capitalize ${
                    isSelected ? 'text-[#1f1b17]' : 'text-[#6c6259]'
                  }`}
                >
                  {view}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      {historyView === 'table' ? (
        <TransactionsTable transactions={transactions} />
      ) : (
        <ScrollView
          className='flex-1'
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <TransactionsChart transactions={transactions} />
        </ScrollView>
      )}
    </View>
  );
}
