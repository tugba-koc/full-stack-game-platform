import { Logo, TransactionHistoryPanel } from '@/components/partials';
import BalanceHistoryChart from '@/components/partials/BalanceHistoryChart';
import useGetBalance from '@/hooks/useGetBalance';
import useGetTransactions from '@/hooks/useGetTransactions';
import useGetUser from '@/hooks/useGetUser';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

const Account = () => {
  const { transactions, isLoading, error } = useGetTransactions();
  const { balance, isLoading: isBalanceLoading } = useGetBalance();
  const [accountTab, setAccountTab] = useState<'transactions' | 'balance'>(
    'transactions',
  );
  const user = useGetUser();

  return (
    <View className='flex-1'>
      <View className='px-6 pt-4 flex flex-row items-center'>
        <Logo />
        <Text className='text-2xl font-normal leading-[44px] text-[#1f1b17]'>
          Welcome <Text className='font-black'>{user ? ` ${user.firstName}` : ''}</Text>
        </Text>
      </View>

      {isLoading ? (
        <ActivityIndicator className='mt-8' size='large' />
      ) : error ? (
        <Text className='mt-8 px-6 text-base text-[#d7263d]'>
          Failed to load transactions.
        </Text>
      ) : (
        <>
          <View
            className='mx-6 mt-5 flex-row border-b border-[#e8dfd2]'
            accessibilityRole='tablist'
          >
            {(['transactions', 'balance'] as const).map((tab) => {
              const isSelected = accountTab === tab;

              return (
                <Pressable
                  key={tab}
                  accessibilityRole='tab'
                  accessibilityState={{ selected: isSelected }}
                  className={`mr-8 border-b-2 py-3 ${
                    isSelected ? 'border-[#d97706]' : 'border-transparent'
                  }`}
                  onPress={() => setAccountTab(tab)}
                >
                  <Text
                    className={`text-base font-bold capitalize ${
                      isSelected ? 'text-[#1f1b17]' : 'text-[#8a8076]'
                    }`}
                  >
                    {tab}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {accountTab === 'transactions' ? (
            <TransactionHistoryPanel transactions={transactions} />
          ) : (
            <ScrollView
              className='flex-1'
              contentContainerStyle={{ paddingBottom: 24 }}
              showsVerticalScrollIndicator={false}
            >
              <View className='mx-6 mt-6 border-b border-[#e8dfd2] pb-6'>
                <Text className='text-sm font-bold uppercase text-[#6c6259]'>
                  Current balance
                </Text>
                {isBalanceLoading ? (
                  <ActivityIndicator className='mt-4 self-start' />
                ) : balance === null ? (
                  <Text className='mt-3 text-base text-[#d7263d]'>
                    Balance unavailable.
                  </Text>
                ) : (
                  <Text className='mt-2 text-4xl font-black text-[#1f1b17]'>
                    {balance.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })}{' '}
                    credits
                  </Text>
                )}
              </View>
              <BalanceHistoryChart
                transactions={transactions}
                currentBalance={balance}
                isBalanceLoading={isBalanceLoading}
              />
            </ScrollView>
          )}
        </>
      )}
    </View>
  );
};

export default Account;
