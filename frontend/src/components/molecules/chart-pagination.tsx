import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import AppButton from '@/components/atoms/buttons/app-button';
import AppText from '@/components/atoms/text/app-text';

type ChartPaginationProps = {
  page: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
};

export default function ChartPagination({
  page,
  pageCount,
  onPrevious,
  onNext,
}: ChartPaginationProps) {
  const { t } = useTranslation();

  if (pageCount <= 1) return null;

  return (
    <View className='mt-4 flex-row items-center justify-between gap-2'>
      <AppButton
        variant='secondary'
        title={t('account.chartPagination.previous')}
        accessibilityRole='button'
        disabled={page === 0}
        onPress={onPrevious}
      />
      <AppText accessibilityLiveRegion='polite' className='text-center'>
        {t('account.chartPagination.page', { current: page + 1, total: pageCount })}
      </AppText>
      <AppButton
        variant='secondary'
        title={t('account.chartPagination.next')}
        accessibilityRole='button'
        disabled={page === pageCount - 1}
        onPress={onNext}
      />
    </View>
  );
}
