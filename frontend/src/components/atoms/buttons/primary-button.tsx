import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import AppButton from './app-button';

type PrimaryButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string;
};

const PrimaryButton = ({
  title,
  onPress,
  disabled,
  loading,
  style,
  className,
}: PrimaryButtonProps) => (
  <AppButton
    title={title}
    onPress={onPress}
    disabled={disabled}
    loading={loading}
    className={className}
    style={style}
  />
);

export default PrimaryButton;
