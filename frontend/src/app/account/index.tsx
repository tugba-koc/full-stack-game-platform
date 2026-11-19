import PrimaryButton from '@/components/Buttons/PrimaryButton';
import {
  HistoryViewSelector,
  Logo,
  TransactionHistoryPanel,
} from '@/components/partials';
import BalanceHistoryChart from '@/components/partials/BalanceHistoryChart';
import { clearSession } from '@/helper';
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
  const { balance, isLoading: isBalanceLoading } = useGetBalance();
  const [accountTab, setAccountTab] = useState<'transactions' | 'balance'>(
    'transactions',
  );
  const [historyView, setHistoryView] = useState<'table' | 'chart'>('table');
  const user = useGetUser();

  return (
    <View className='flex-1'>
      <View className='px-4 py-4 flex flex-row justify-between items-center'>
        <View className='pt-4 flex flex-row items-center'>
          <Logo />
          <Text className='text-2xl font-normal leading-[44px] text-[#1f1b17]'>
            Welcome{' '}
            <Text className='font-black'>
              {user ? ` ${user.firstName}!` : ''}
            </Text>
          </Text>
        </View>

        <PrimaryButton
          className='h-[40px] mt-4'
          title='Logout'
          onPress={clearSession}
        />
      </View>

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
        <View className='px-6 pt-5'>
          <HistoryViewSelector
            historyView={historyView}
            onHistoryViewChange={setHistoryView}
          />
        </View>
      ) : null}
      <AccountActivity
        accountTab={accountTab}
        balance={balance}
        isBalanceLoading={isBalanceLoading}
        historyView={historyView}
      />
    </View>
  );
};

const AccountActivity = ({
  accountTab,
  balance,
  isBalanceLoading,
  historyView,
}: {
  accountTab: 'transactions' | 'balance';
  balance: number | null;
  isBalanceLoading: boolean;
  historyView: 'table' | 'chart';
}) => {
  const { transactions, isLoading, hasLoaded, error, order, setOrder } =
    useGetTransactions();

  if (accountTab === 'transactions') {
    if (isLoading && !hasLoaded) {
      return <ActivityIndicator className='mt-8' size='large' />;
    }

    if (error && !hasLoaded) {
      return (
        <Text className='mt-8 px-6 text-base text-[#d7263d]'>
          Failed to load transactions.
        </Text>
      );
    }

    return (
      <View className='flex-1'>
        <TransactionHistoryPanel
          transactions={transactions}
          order={order}
          onOrderChange={setOrder}
          historyView={historyView}
          isLoading={isLoading}
          hasError={Boolean(error)}
        />
      </View>
    );
  }

  return (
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
            $
          </Text>
        )}
      </View>
      <BalanceHistoryChart
        transactions={transactions}
        currentBalance={balance}
        isBalanceLoading={isBalanceLoading}
        isTransactionsLoading={isLoading && !hasLoaded}
        hasTransactionsError={Boolean(error) && !hasLoaded}
      />
    </ScrollView>
  );
};

export default Account;
