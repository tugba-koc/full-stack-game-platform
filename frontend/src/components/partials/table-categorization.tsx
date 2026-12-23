import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import {
  View,
  TouchableOpacity
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { quickPicks } from '../constants';
import { useTranslation } from 'react-i18next';

export default function TableCategorization({ data }: { data: typeof quickPicks }) {
  const { t } = useTranslation();

  return (
    <View className='mt-8 px-6'>
      <View className='flex-row items-center justify-between'>
        <AppText className='text-2xl font-black text-[#1f1b17]'>
          {t('home.quickPicksHeading')}
        </AppText>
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
            <AppText className='mt-4 text-lg font-bold text-[#1f1b17]'>
              {t(item.labelKey)}
            </AppText>
            <AppText className='mt-1 text-sm leading-5 text-[#6c6259]'>
              {t(item.descriptionKey)}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
