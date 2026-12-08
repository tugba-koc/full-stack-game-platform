import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TextInputEndEditingEventData,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeSyntheticEvent } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type InputFieldProps = {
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
  label
}: InputFieldProps) => {
  const [hidePassword, setHidePassword] = useState<boolean>(secureTextEntry);

  return (
    <View className='gap-1'>
      {label && <Text className=''>{label}</Text>}
      <View
        className={`bg-white flex-row px-4 items-center justify-center border border-gray-300 rounded-full ${errorMessage ? 'border-rose-600' : ''}`}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={24}
            color='#ccc'
            style={{ marginRight: 6 }}
          />
        )}
        
        <TextInput
          className={`flex-1 text-base text-slate-900`}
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
          <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
            <Ionicons
              name={hidePassword ? 'eye-off' : 'eye-outline'}
              size={22}
              color='#ccc'
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>
        )}
      </View>
      {errorMessage ? (
        <Text className='text-sm text-rose-600 mt-0'>{errorMessage}</Text>
      ) : null}
    </View>
  );
};

export default InputField;
