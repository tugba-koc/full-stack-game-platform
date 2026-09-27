import React, { useState } from 'react';
import InputField from '../Form/InputField';
import { Text, TouchableOpacity, View } from 'react-native';
import PrimaryButton from '../Buttons/PrimaryButton';
import { useRouter } from 'expo-router';
import { UI_PAGES } from './constants';
import login from '@/services/login';
import { setItemToSecureStore } from '@/helper';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errorLogin, setErrorLogin] = useState('');

  const router = useRouter();

  const redirectToSignup = () => {
    router.navigate(UI_PAGES.REGISTER);
  };

  const redirectToForgotPassword = () => {
    router.navigate(UI_PAGES.FORGOT_PASSWORD);
  };

  const callLoginApi = async () => {
    try {
      const response = await login({ email, password });
      const token = response.token;
      await setItemToSecureStore('token', token);
      if (response.userId) {
        await setItemToSecureStore('userId', response.userId);
      }
      router.navigate(UI_PAGES.HOME);
    } catch (error) {
      console.error('Error logging in:', error);
      setErrorLogin(
        'Login failed. Please check your credentials and try again.',
      );
    }
  };

  return (
    <View className='gap-4'>
      <Text className='text-2xl font-bold text-center text-slate-900'>
        Login
      </Text>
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
          <Text className='text-base font-medium text-slate-500 text-right'>
            Forgot Password?
          </Text>
        </TouchableOpacity>
        {errorLogin !== '' && (
          <Text className='text-base font-medium text-red-500 text-center'>
            {errorLogin}
          </Text>
        )}
        <PrimaryButton
          disabled={email === '' || password === ''}
          title='Login'
          onPress={callLoginApi}
        />
        <TouchableOpacity onPress={redirectToSignup}>
          <Text className='text-base font-semibold text-rose-600 text-center'>
            Don't have an account? Sign up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;
