import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import UiButton from '@/components/atoms/UiButton';

type SecondaryButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string;
};

const SecondaryButton = ({
  title,
  onPress,
  disabled,
  loading,
  style,
  className,
}: SecondaryButtonProps) => {
  return (
    <UiButton
      title={title}
      variant='secondary'
      onPress={onPress}
      disabled={disabled}
      loading={loading}
      className={className}
      style={style}
    />
  );
};

export default SecondaryButton;
