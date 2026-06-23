import React from 'react'
import { Text, TouchableOpacity } from 'react-native';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

const PrimaryButton = ({ title, onPress, disabled }: PrimaryButtonProps) => {
  return (
    <TouchableOpacity
      className={`w-full py-4 rounded-full items-center justify-center ${disabled ? 'bg-gray-300' : 'bg-red-500'}`}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className='text-base text-white text-center font-semibold'>{title}</Text>
    </TouchableOpacity>
  )
}

export default PrimaryButton