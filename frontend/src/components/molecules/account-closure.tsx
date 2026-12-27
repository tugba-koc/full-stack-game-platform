import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import AppButton from '@/components/atoms/buttons/app-button';
import AppText from '@/components/atoms/text/app-text';

type AccountClosureProps = {
  isUnsubscribing: boolean;
  hasError: boolean;
  onUnsubscribe: () => void;
};

const AccountClosure = ({ isUnsubscribing, hasError, onUnsubscribe }: AccountClosureProps) => {
  const { t } = useTranslation();

  return (
    <View className='mt-6 rounded-xl border border-[#e8dfd2] bg-[#fffaf4] p-5'>
      <AppText className='text-lg font-bold text-[#1f1b17]' accessibilityRole='header'>
        {t('account.profile.closureTitle')}
      </AppText>
      <AppText className='mt-2 text-base leading-6 text-[#6c6259]'>
        {t('account.profile.closureDescription')}
      </AppText>
      {hasError && (
        <AppText className='mt-4 text-base text-[#d7263d]' accessibilityLiveRegion='polite'>
          {t('account.profile.error')}
        </AppText>
      )}
      <AppButton
        variant='secondary'
        className='mt-5 min-h-11 self-start px-5'
        accessibilityRole='button'
        title={isUnsubscribing
          ? t('account.profile.unsubscribing')
          : t('account.profile.unsubscribe')}
        disabled={isUnsubscribing}
        onPress={onUnsubscribe}
      />
    </View>
  );
};

export default AccountClosure;
