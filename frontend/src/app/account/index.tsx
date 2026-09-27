import { TransactionsTable } from '@/components/partials';
import useGetTransactions from '@/hooks/useGetTransactions';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

const Account = () => {
  const { transactions, isLoading, error } = useGetTransactions();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View className='px-6 pt-4'>
        <Text className='text-4xl font-black leading-[44px] text-[#1f1b17]'>
          My Account
        </Text>
      </View>

      {isLoading ? (
        <ActivityIndicator className='mt-8' size='large' />
      ) : error ? (
        <Text className='mt-8 px-6 text-base text-[#d7263d]'>
          Failed to load transactions.
        </Text>
      ) : (
        <TransactionsTable transactions={transactions} />
      )}
    </ScrollView>
  );
};

export default Account;
