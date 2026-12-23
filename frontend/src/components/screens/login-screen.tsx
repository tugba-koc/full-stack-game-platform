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
import login from '@/services/login';
import { setItemToSecureStore } from '@/helper';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errorLogin, setErrorLogin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const redirectToSignup = () => {
    router.navigate(UI_PAGES.REGISTER as Href);
  };

  const redirectToForgotPassword = () => {
    router.navigate(UI_PAGES.FORGOT_PASSWORD as Href);
  };

  const callLoginApi = async () => {
    setIsSubmitting(true);
    try {
      const {token} = await login({ email, password });
      await setItemToSecureStore('token', token);
      if (token) {
        await setItemToSecureStore('token', token);
      }
      router.navigate(UI_PAGES.HOME as Href);
    } catch (error) {
      console.error('Error logging in:', error);
      setErrorLogin(
        'Login failed. Please check your credentials and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className='gap-4'>
      <AppText className='text-2xl font-bold text-center text-slate-900'>
        Login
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
          placeholder='Enter your password'
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />
        <TouchableOpacity onPress={redirectToForgotPassword}>
          <AppText className='text-base font-medium text-slate-500 text-right'>
            Forgot Password?
          </AppText>
        </TouchableOpacity>
        {errorLogin !== '' && (
          <AppText className='text-base font-medium text-red-500 text-center'>
            {errorLogin}
          </AppText>
        )}
        <PrimaryButton
          disabled={email === '' || password === '' || isSubmitting}
          loading={isSubmitting}
          title='Login'
          onPress={callLoginApi}
        />
        <TouchableOpacity onPress={redirectToSignup}>
          <AppText className='text-base font-semibold text-rose-600 text-center'>
            Don&apos;t have an account? Sign up
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;
