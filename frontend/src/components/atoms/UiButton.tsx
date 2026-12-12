import React from 'react';
import {
  StyleProp,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { cn } from '@/helper/cn';

const buttonVariants = {
  primary: {
    container: 'bg-red-500',
    text: 'text-white',
  },
  secondary: {
    container: 'border border-red-500 bg-white',
    text: 'text-red-500',
  },
} as const;

type UiButtonProps = Omit<TouchableOpacityProps, 'style'> & {
  title: string;
  variant?: keyof typeof buttonVariants;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

const UiButton = ({
  title,
  variant = 'primary',
  disabled,
  className,
  style,
  ...props
}: UiButtonProps) => {
  const styles = buttonVariants[variant];

  return (
    <TouchableOpacity
      {...props}
      style={style}
      disabled={disabled}
      className={cn(
        'items-center justify-center rounded-full px-4 py-2',
        disabled
          ? 'border border-gray-300 bg-gray-100'
          : styles.container,
        className,
      )}
    >
      <Text
        className={cn(
          'text-center text-base font-semibold',
          disabled ? 'text-gray-400' : styles.text,
        )}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default UiButton;
