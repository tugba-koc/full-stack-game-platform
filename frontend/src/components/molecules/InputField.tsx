import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputEndEditingEventData,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeSyntheticEvent } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import ErrorText from '@/components/atoms/text/ErrorText';
import AppText from '@/components/atoms/text/AppText';

const styles = StyleSheet.create({
  icon: {
    marginRight: 6,
  },
  passwordIcon: {
    marginLeft: 6,
  },
});

export type InputFieldProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  value: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  errorMessage?: string;
  onBlurText?: (text: string) => void;
  label?: string;
};

const InputField = ({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  errorMessage,
  onBlurText,
  label,
}: InputFieldProps) => {
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  return (
    <View className='gap-1'>
      {label && <AppText className='text-slate-900' variant='body'>{label}</AppText>}
      <View
        className={`items-center justify-center rounded-full border bg-white px-4 ${
          errorMessage ? 'border-rose-600' : 'border-gray-300'
        } flex-row`}
      >
        {icon && (
          <Ionicons name={icon} size={24} color='#ccc' style={styles.icon} />
        )}
        <TextInput
          className='flex-1 text-base text-slate-900'
          placeholder={placeholder}
          placeholderTextColor='#94a3b8'
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && hidePassword}
          onEndEditing={(
            event: NativeSyntheticEvent<TextInputEndEditingEventData>,
          ) => onBlurText?.(event.nativeEvent.text)}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidePassword((hidden) => !hidden)}>
            <Ionicons
              name={hidePassword ? 'eye-off' : 'eye-outline'}
              size={22}
              color='#ccc'
              style={styles.passwordIcon}
            />
          </TouchableOpacity>
        )}
      </View>
      {errorMessage ? (
        <ErrorText className='mt-0'>{errorMessage}</ErrorText>
      ) : null}
    </View>
  );
};

export default InputField;
