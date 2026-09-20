import React from 'react';
import { Text, View } from 'react-native';

const EntranceDescription = () => {
  return (
    <View className='px-6 pt-4'>
      <Text className='text-sm font-semibold uppercase tracking-[2px] text-[#9a5b38]'>
        Game Platform
      </Text>
      <Text className='mt-3 text-4xl font-black leading-[44px] text-[#1f1b17]'>
        Discover your next{`\n`}favorite battleground.
      </Text>
      <Text className='mt-3 max-w-[320px] text-base leading-6 text-[#5b5149]'>
        Featured tournaments, fresh releases, and social play all in one
        polished home screen.
      </Text>
    </View>
  );
};

export default EntranceDescription;
