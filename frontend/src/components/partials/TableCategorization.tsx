import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { homeCopy, quickPicks } from '../constants';

export default function TableCategorization({ data }: { data: typeof quickPicks }) {
  return (
    <View className='mt-8 px-6'>
      <View className='flex-row items-center justify-between'>
        <Text className='text-2xl font-black text-[#1f1b17]'>
          {homeCopy.quickPicksHeading}
        </Text>
      </View>

      <View className='mt-4 flex-row flex-wrap justify-between gap-y-4'>
        {data.map((item) => (
          <TouchableOpacity
            key={item.id}
            className='w-[48%] rounded-[24px] bg-white px-4 py-5'
          >
            <View
              className={`h-12 w-12 items-center justify-center rounded-2xl ${item.accent}`}
            >
              <Ionicons
                name={item.icon as keyof typeof Ionicons.glyphMap}
                size={22}
                color='#1f1b17'
              />
            </View>
            <Text className='mt-4 text-lg font-bold text-[#1f1b17]'>
              {item.label}
            </Text>
            <Text className='mt-1 text-sm leading-5 text-[#6c6259]'>
              {item.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
