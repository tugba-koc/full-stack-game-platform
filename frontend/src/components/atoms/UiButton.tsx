import React from 'react';
import {
  ActivityIndicator,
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
  loading?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

const UiButton = ({
  title,
  variant = 'primary',
  loading = false,
  disabled,
  className,
  style,
  ...props
}: UiButtonProps) => {
  const styles = buttonVariants[variant];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      {...props}
      style={style}
      disabled={isDisabled}
      className={cn(
        'items-center justify-center rounded-full px-4 py-2',
        isDisabled
          ? 'border border-gray-300 bg-gray-100'
          : styles.container,
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator
          size='small'
          color={variant === 'secondary' ? '#ef4444' : '#9ca3af'}
        />
      ) : (
        <Text
          className={cn(
            'text-center text-base font-semibold',
            isDisabled ? 'text-gray-400' : styles.text,
          )}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default UiButton;
