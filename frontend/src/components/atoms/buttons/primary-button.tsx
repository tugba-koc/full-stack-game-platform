import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import AppButton from './app-button';

type PrimaryButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  loadingAppearance?: 'default' | 'on-color';
  style?: StyleProp<ViewStyle>;
  className?: string;
};

const PrimaryButton = ({
  title,
  onPress,
  disabled,
  loading,
  loadingAppearance,
  style,
  className,
}: PrimaryButtonProps) => (
  <AppButton
    title={title}
    onPress={onPress}
    disabled={disabled}
    loading={loading}
    loadingAppearance={loadingAppearance}
    className={className}
    style={style}
  />
);

export default PrimaryButton;
