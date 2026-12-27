import PrimaryButton from '@/components/atoms/buttons/primary-button';
import {
  HistoryViewSelector,
  Logo,
  ProfileSection,
  TransactionHistoryPanel,
  } from '@/components/partials';
import BalanceHistoryChart from '@/components/partials/balance-history-chart';
import { clearSession } from '@/helper';
import useGetBalance from '@/hooks/use-get-balance';
import useGetTransactions from '@/hooks/use-get-transactions';
import useGetUser from '@/hooks/use-get-user';
import deleteAccount from '@/services/delete-account';
import removeAccountFromCommunities from '@/services/remove-account-from-communities';
import * as SecureStore from 'expo-secure-store';
import { useTranslation } from 'react-i18next';
import AppText from '@/components/atoms/text/app-text';
import React, { useState } from 'react';
import {
  Alert,
  ActivityIndicator,
  Pressable,
  ScrollView,
  View
} from 'react-native';

const Account = () => {
  const { t } = useTranslation();
  const { balance, isLoading: isBalanceLoading } = useGetBalance();
  const [accountTab, setAccountTab] = useState<
    'profile' | 'transactions' | 'balance'
  >('profile');
  const [historyView, setHistoryView] = useState<'table' | 'chart'>('table');
  const { user, isLoading: isUserLoading, error: userError } = useGetUser();
  const [isUnsubscribing, setIsUnsubscribing] = useState(false);
  const [unsubscribeError, setUnsubscribeError] = useState(false);

  const unsubscribe = async () => {
    setIsUnsubscribing(true);
    setUnsubscribeError(false);
    try {
      const token = await SecureStore.getItemAsync('token');
      if (!token) {
        throw new Error('Authentication token is missing');
      }
      await removeAccountFromCommunities(token);
      await deleteAccount(token);
      await clearSession('/');
    } catch (error) {
      console.error('Account unsubscribe failed:', error);
      setUnsubscribeError(true);
    } finally {
      setIsUnsubscribing(false);
    }
  };

  const confirmUnsubscribe = () => {
    Alert.alert(
      t('account.profile.confirmTitle'),
      t('account.profile.confirmMessage'),
      [
        { text: t('account.profile.cancelAction'), style: 'cancel' },
        {
          text: t('account.profile.confirmAction'),
          style: 'destructive',
          onPress: () => void unsubscribe(),
        },
      ],
    );
  };

  return (
    <View className='flex-1'>
      <View className='px-4 py-4 flex flex-row justify-between items-center'>
        <View className='pt-4 flex flex-row items-center'>
          <Logo />
          <AppText className='text-2xl font-normal leading-[44px] text-[#1f1b17]'>
            Welcome{' '}
            <AppText className='text-2xl font-black'>
              {user ? ` ${user.firstName}!` : ''}
            </AppText>
          </AppText>
        </View>

        <PrimaryButton
          className='h-[40px] mt-4'
          title='Logout'
          onPress={() => void clearSession()}
        />
      </View>

      <View
        className='mx-6 mt-5 flex-row border-b border-[#e8dfd2]'
        accessibilityRole='tablist'
      >
        {(['profile', 'transactions', 'balance'] as const).map((tab) => {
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
              <AppText
                className={`text-base font-bold capitalize ${
                  isSelected ? 'text-[#1f1b17]' : 'text-[#8a8076]'
                }`}
              >
                {t(`account.tabs.${tab}`)}
              </AppText>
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
      {accountTab === 'profile' ? (
        <ProfileSection
          user={user}
          isLoading={isUserLoading}
          error={userError}
          isUnsubscribing={isUnsubscribing}
          actionError={unsubscribeError}
          onUnsubscribe={confirmUnsubscribe}
        />
      ) : (
        <AccountActivity
          accountTab={accountTab}
          balance={balance}
          isBalanceLoading={isBalanceLoading}
          historyView={historyView}
        />
      )}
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
        <AppText className='mt-8 px-6 text-base text-[#d7263d]'>
          Failed to load transactions.
        </AppText>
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
        <AppText className='text-sm font-bold uppercase text-[#6c6259]'>
          Current balance
        </AppText>
        {isBalanceLoading ? (
          <ActivityIndicator className='mt-4 self-start' />
        ) : balance === null ? (
          <AppText className='mt-3 text-base text-[#d7263d]'>
            Balance unavailable.
          </AppText>
        ) : (
          <AppText className='mt-2 text-4xl font-black text-[#1f1b17]'>
            {balance.toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })}{' '}
            $
          </AppText>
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
