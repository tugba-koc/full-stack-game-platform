import {
  HistoryViewSelector,
  ProfileSection,
  TransactionHistoryPanel,
  } from '@/components/partials';
import AccountHeader from '@/components/organisms/account-header';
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
import AppButton from '@/components/atoms/buttons/app-button';
import React, { useState } from 'react';
import {
  Alert,
  ActivityIndicator,
  Pressable,
  ScrollView,
  View
} from 'react-native';

const Account = ({ showHeader = true }: { showHeader?: boolean }) => {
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
      {showHeader && <AccountHeader firstName={user?.firstName} showLogout />}

      <View className='px-6 pt-6'>
        <AppText variant='eyebrow'>{t('account.eyebrow')}</AppText>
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
          key={accountTab}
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
  const { t } = useTranslation();
  const {
    transactions, isLoading, hasLoaded, error, order, setOrder,
    page, pageSize, pageCount, previousPage, nextPage, retry,
    totalElements, totalWins, maxWinning, subsequentNetChange,
  } = useGetTransactions(accountTab === 'balance');

  if (accountTab === 'transactions') {
    if (isLoading && !hasLoaded) {
      return <ActivityIndicator className='mt-8' size='large' />;
    }

    if (error && !hasLoaded) {
      return (
        <View className='mt-8 items-center gap-4 px-6'>
          <AppText className='text-base text-[#d7263d]'>
            {t('account.transactions.loadError')}
          </AppText>
          <AppButton variant='secondary' title={t('account.chartPagination.retry')} onPress={retry} />
        </View>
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
          page={page}
          pageSize={pageSize}
          pageCount={pageCount}
          onPreviousPage={previousPage}
          onNextPage={nextPage}
          totalElements={totalElements}
          totalWins={totalWins}
          maxWinning={maxWinning}
          onRetry={retry}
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
        isTransactionsLoading={isLoading}
        hasTransactionsError={Boolean(error)}
        subsequentNetChange={subsequentNetChange}
        page={page}
        pageSize={pageSize}
        pageCount={pageCount}
        onPreviousPage={previousPage}
        onNextPage={nextPage}
        onRetry={retry}
      />
    </ScrollView>
  );
};

export default Account;
