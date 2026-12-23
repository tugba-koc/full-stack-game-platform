import {
  TransactionOrder } from '@/services/get-transactions';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { Pressable,
  View
} from 'react-native';

export default function DateOrder({
  order,
  onOrderChange,
}: {
  order: TransactionOrder;
  onOrderChange: (order: TransactionOrder) => void;
}) {
  const nextOrder = order === 'desc' ? 'asc' : 'desc';
  const currentLabel = order === 'desc' ? 'Newest first' : 'Oldest first';
  const nextLabel = nextOrder === 'desc' ? 'Newest first' : 'Oldest first';

  return (
    <View className='mt-4 flex-row items-center justify-between'>
      <Pressable
        accessibilityRole='button'
        accessibilityLabel={`Change transaction order to ${nextLabel}`}
        className='rounded-md border border-[#d8cfc0] bg-white px-4 py-2'
        onPress={() => onOrderChange(nextOrder)}
      >
        <View className='flex-row items-center gap-2'>
          <Ionicons
            name={order === 'desc' ? 'arrow-down' : 'arrow-up'}
            size={16}
            color='#6c6259'
            accessible={false}
          />
          <AppText className='text-sm font-bold text-[#1f1b17]'>
            {currentLabel}
          </AppText>
        </View>
      </Pressable>
    </View>
  );
}
