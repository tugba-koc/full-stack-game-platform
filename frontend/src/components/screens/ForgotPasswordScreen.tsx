import React, { useState } from 'react';
import InputField from '../Form/InputField';
import { Text, TouchableOpacity, View } from 'react-native';
import PrimaryButton from '../Buttons/PrimaryButton';
import { useRouter } from 'expo-router';
import { UI_PAGES } from './constants';

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const router = useRouter();

  const redirectToLogin = () => {
    router.navigate(UI_PAGES.LOGIN);
  };

  return (
    <View className='px-4 gap-4'>
      <Text className='text-2xl font-bold text-center text-slate-900'>
        Forgot Password
      </Text>
      <InputField
        icon='mail'
        placeholder='Enter your email'
        value={email}
        onChangeText={setEmail}
        secureTextEntry={false}
      />
      <InputField
        icon='lock-closed'
        placeholder='Enter new password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />
      <InputField
        icon='lock-closed'
        placeholder='Confirm your new password'
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry={true}
      />
      <PrimaryButton
        disabled={email === '' || password === '' || newPassword === ''}
        title='Signup'
        onPress={() => console.log('Signup button pressed')}
      />
      <TouchableOpacity onPress={redirectToLogin}>
        <Text className='text-base font-semibold text-rose-600 text-right'>
          Remember your password? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForgotPasswordScreen;
