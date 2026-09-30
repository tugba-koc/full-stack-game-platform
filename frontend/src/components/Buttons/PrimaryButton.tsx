import React from 'react';
import { StyleProp, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { cn } from '../../helper/cn';

type PrimaryButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string;
};

const PrimaryButton = ({
  title,
  onPress,
  disabled,
  style,
  className,
}: PrimaryButtonProps) => {
  return (
    <TouchableOpacity
      style={style}
      className={cn(
        'py-2 px-4 rounded-full items-center justify-center',
        disabled ? 'bg-gray-300' : 'bg-red-500',
        className,
      )}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className='text-base text-white text-center font-semibold'>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;
