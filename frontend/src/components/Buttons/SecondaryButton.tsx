import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import UiButton from '@/components/atoms/UiButton';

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
    <UiButton
      title={title}
      variant='secondary'
      onPress={onPress}
      disabled={disabled}
      className={className}
      style={style}
    />
  );
};

export default SecondaryButton;
