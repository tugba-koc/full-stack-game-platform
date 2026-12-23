import React, { useState } from 'react';
import AppText from '@/components/atoms/text/app-text';
import InputField from '../molecules/input-field';
import {
  TouchableOpacity,
  View
} from 'react-native';
import PrimaryButton from '../atoms/buttons/primary-button';
import { Href, useRouter } from 'expo-router';
import { UI_PAGES } from './constants';
import forgotPassword from '@/services/forgot-password';
import Ionicons from '@expo/vector-icons/Ionicons';

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errorForgetPassword, setErrorForgetPassword] = useState('');

  const [isDone, setIsDone] = useState(false);

  const router = useRouter();

  const redirectToLogin = () => {
    router.navigate(UI_PAGES.LOGIN as Href);
  };

  const callForgetPasswordApi = async () => {
    try {
      await forgotPassword({ email, password, confirmPassword });
      setIsDone(true);
      // redirectToLogin();
    } catch (error) {
      console.error('Error resetting password:', error);
      setErrorForgetPassword(
        'Password reset failed. Please check your credentials and try again.',
      );
      setIsDone(false);
    }
  };

  if (isDone) {
    return (
      <View className='flex-1 justify-center items-center gap-4'>
        <Ionicons name='checkmark-circle' size={64} color='green' />
        <AppText className='text-2xl font-bold text-center text-slate-900'>
          Password Reset Successful!
        </AppText>

        <TouchableOpacity onPress={redirectToLogin}>
          <AppText className='text-base font-semibold text-rose-600 text-right'>
            Go to Login
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className='gap-4'>
      <AppText className='text-2xl font-bold text-center text-slate-900'>
        Forgot Password
      </AppText>
      <View className='px-4 gap-4'>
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
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={true}
        />
        <PrimaryButton
          disabled={email === '' || password === '' || confirmPassword === ''}
          title='Reset Password'
          onPress={callForgetPasswordApi}
        />
        {errorForgetPassword !== '' && (
          <AppText className='text-base font-semibold text-rose-600 text-center'>
            {errorForgetPassword}
          </AppText>
        )}
        <TouchableOpacity onPress={redirectToLogin}>
          <AppText className='text-base font-semibold text-rose-600 text-right'>
            Remember your password? Login
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ForgotPasswordScreen;
