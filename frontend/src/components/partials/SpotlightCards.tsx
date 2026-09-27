import React from 'react';
import { Text, View } from 'react-native';
import { spotlightCards } from '@/components/constants';

const SpotlightCards = ({ data }: { data: typeof spotlightCards }) => {
  return (
    <View className='mt-8 px-6'>
      <Text className='text-2xl font-black text-[#1f1b17]'>Spotlight</Text>

      {data.map(({id, eyebrow, title, description}: typeof spotlightCards[number]) => (
        <View key={id} className='mt-4 rounded-[24px] bg-white p-5'>
          <Text className='text-xs font-bold uppercase tracking-[2px] text-[#9a5b38]'>
            {eyebrow}
          </Text>
          <Text className='mt-2 text-xl font-black text-[#1f1b17]'>
            {title}
          </Text>
          <Text className='mt-2 text-sm leading-6 text-[#5b5149]'>
            {description}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default SpotlightCards;
