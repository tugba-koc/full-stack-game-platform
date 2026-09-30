import React from 'react';
import { StyleProp, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { cn } from '../../helper/cn';

type SecondaryButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string;
};

const SecondaryButton = ({
  title,
  onPress,
  disabled,
  style,
  className,
}: SecondaryButtonProps) => {
  return (
    <TouchableOpacity
      style={style}
      className={cn(
        'py-2 px-4 rounded-full items-center justify-center border',
        disabled ? 'bg-gray-100 border-gray-300' : 'bg-white border-red-500',
        className,
      )}
      onPress={onPress}
      disabled={disabled}
    >
      <Text
        className={cn(
          'text-base text-center font-semibold',
          disabled ? 'text-gray-400' : 'text-red-500',
        )}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default SecondaryButton;
