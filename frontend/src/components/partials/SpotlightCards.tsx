import React from 'react';
import { View } from 'react-native';
import { homeCopy, spotlightCards } from '@/components/constants';
import AppText from '@/components/atoms/AppText';

const SpotlightCards = ({ data }: { data: typeof spotlightCards }) => {
  return (
    <View className='mt-8 px-6'>
      <AppText variant='heading'>
        {homeCopy.spotlightHeading}
      </AppText>

      {data.map(({ id, eyebrow, title, description }: typeof spotlightCards[number]) => (
        <View key={id} className='mt-4 rounded-[24px] bg-white p-5'>
          <AppText variant='eyebrow'>
            {eyebrow}
          </AppText>
          <AppText className='mt-2' variant='title'>
            {title}
          </AppText>
          <AppText className='mt-2' variant='body'>
            {description}
          </AppText>
        </View>
      ))}
    </View>
  );
};

export default SpotlightCards;
