import React from 'react';
import { View } from 'react-native';
import { spotlightCards } from '@/components/constants';
import AppText from '@/components/atoms/text/app-text';
import { useTranslation } from 'react-i18next';

const SpotlightCards = ({ data }: { data: typeof spotlightCards }) => {
  const { t } = useTranslation();

  return (
    <View className='mt-8 px-6'>
      <AppText variant='heading'>
        {t('home.spotlightHeading')}
      </AppText>

      {data.map(
        ({
          id,
          eyebrowKey,
          titleKey,
          descriptionKey,
        }: (typeof spotlightCards)[number]) => (
          <View key={id} className='mt-4 rounded-[24px] bg-white p-5'>
            <AppText variant='eyebrow'>{t(eyebrowKey)}</AppText>
            <AppText className='mt-2' variant='title'>
              {t(titleKey)}
            </AppText>
            <AppText className='mt-2' variant='body'>
              {t(descriptionKey)}
            </AppText>
          </View>
        ),
      )}
    </View>
  );
};

export default SpotlightCards;
