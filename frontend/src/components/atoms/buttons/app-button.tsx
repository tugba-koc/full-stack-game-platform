import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import {
  ActivityIndicator,
  StyleProp,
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
  game: {
    container: 'bg-violet-700',
    text: 'text-2xl text-white',
  },
  secondary: {
    container: 'border border-red-500 bg-white',
    text: 'text-red-500',
  },
  ghost: {
    container: 'bg-transparent',
    text: 'text-slate-500',
  },
} as const;

type AppButtonProps = Omit<TouchableOpacityProps, 'style'> & {
  title: string;
  variant?: keyof typeof buttonVariants;
  loading?: boolean;
  loadingAppearance?: 'default' | 'on-color';
  className?: string;
  textClassName?: string;
  style?: StyleProp<ViewStyle>;
};

const AppButton = ({
  title,
  variant = 'primary',
  loading = false,
  loadingAppearance = 'default',
  disabled,
  className,
  textClassName,
  style,
  ...props
}: AppButtonProps) => {
  const styles = buttonVariants[variant];
  const isDisabled = disabled || loading;
  const isColorLoading = loading && loadingAppearance === 'on-color';

  return (
    <TouchableOpacity
      {...props}
      style={style}
      disabled={isDisabled}
      accessibilityLabel={props.accessibilityLabel ?? (isColorLoading ? title : undefined)}
      accessibilityState={loadingAppearance === 'on-color'
        ? { ...props.accessibilityState, disabled: isDisabled, busy: loading }
        : props.accessibilityState}
      className={cn(
        'items-center justify-center rounded-full px-4 py-2',
        isDisabled && !isColorLoading
          ? 'border border-gray-300 bg-gray-100'
          : styles.container,
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator
          size='small'
          color={isColorLoading ? '#ffffff' : variant === 'secondary' ? '#ef4444' : '#9ca3af'}
        />
      ) : (
        <AppText
          className={cn(
            'text-center text-base font-semibold',
            isDisabled ? 'text-gray-400' : styles.text,
            textClassName,
          )}
        >
          {title}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
