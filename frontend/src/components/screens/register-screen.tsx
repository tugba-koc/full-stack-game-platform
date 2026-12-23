import React, { useState } from 'react';
import AppText from '@/components/atoms/text/app-text';
import InputField from '../molecules/input-field';
import {
  TouchableOpacity,
  View
} from 'react-native';
import ErrorText from '@/components/atoms/text/error-text';
import PrimaryButton from '../atoms/buttons/primary-button';
import {
  isValidEmail,
  isValidPassword,
  isValidUsername,
  setItemToSecureStore,
} from '@/helper';
import register from '@/services/register';
import { Href, useRouter } from 'expo-router';
import { UI_PAGES } from './constants';
import login from '@/services/login';

const RegisterScreen = () => {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errorMail, setErrorMail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [errorFirstName, setErrorFirstName] = useState('');
  const [errorLastName, setErrorLastName] = useState('');
  const [errorRegister, setErrorRegister] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFormatHints, setShowFormatHints] = useState({
    email: false,
    firstName: false,
    lastName: false,
    password: false,
  });

  const callRegisterApi = async () => {
    setIsSubmitting(true);
    try {
      await register({ email, password, firstName, lastName });
      try {
        const response = await login({ email, password });

        const { token, firstName: responseFirstName, userId } = response || {};

        if (token) {
          await setItemToSecureStore('token', token);
          await setItemToSecureStore('firstName', responseFirstName);
          if (userId) {
            await setItemToSecureStore('userId', userId);
          }
        }
        router.navigate(UI_PAGES.WELCOME as Href);
      } catch (error) {
        console.error('Error logging in user after registration:', error);
        setErrorRegister(
          'Login failed after registration. Please try logging in.',
        );
      }
    } catch (error) {
      console.error('Error registering user:', error);
      setErrorRegister('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const redirectToLogin = () => {
    router.navigate(UI_PAGES.LOGIN as Href);
  };

  return (
    <View className='px-4 gap-4'>
      <AppText className='text-2xl font-bold text-center text-slate-900'>
        Register
      </AppText>
      <View>
        <InputField
          icon='mail'
          label='Email'
          placeholder='Enter your email'
          value={email}
          onChangeText={(onChangeText) => {
            setEmail(onChangeText);
            setShowFormatHints((hints) => ({ ...hints, email: false }));
          }}
          secureTextEntry={false}
          errorMessage={errorMail}
          onBlurText={(value) => {
            setErrorMail(
              value === ''
                ? 'Email is required'
                : isValidEmail(value)
                  ? ''
                  : 'Invalid email format',
            );
            setShowFormatHints((hints) => ({
              ...hints,
              email: value !== '' && !isValidEmail(value),
            }));
          }}
        />
        {showFormatHints.email && !isValidEmail(email) && (
          <AppText className='text-sm text-slate-500 mt-0'>
            Email must be in a valid format (e.g., example@example.com)
          </AppText>
        )}
      </View>
      <View className=''>
        <InputField
          icon='text'
          label='First Name'
          placeholder='Enter your first name'
          value={firstName}
          onChangeText={(onChangeText) => {
            setFirstName(onChangeText);
            setShowFormatHints((hints) => ({ ...hints, firstName: false }));
          }}
          secureTextEntry={false}
          errorMessage={errorFirstName}
          onBlurText={(value) => {
            setErrorFirstName(
              value === ''
                ? 'First name is required'
                : isValidUsername(value)
                  ? ''
                  : 'Invalid first name format',
            );
            setShowFormatHints((hints) => ({
              ...hints,
              firstName: value !== '' && !isValidUsername(value),
            }));
          }}
        />
        {showFormatHints.firstName && !isValidUsername(firstName) && (
          <AppText className='text-sm text-slate-500'>
            Username must be between 3 and 20 characters long and can only
            contain letters, numbers, and underscores.
          </AppText>
        )}
      </View>
      <View className=''>
        <InputField
          label='Last Name'
          icon='text'
          placeholder='Enter your last name'
          value={lastName}
          onChangeText={(onChangeText) => {
            setLastName(onChangeText);
            setShowFormatHints((hints) => ({ ...hints, lastName: false }));
          }}
          secureTextEntry={false}
          errorMessage={errorLastName}
          onBlurText={(value) => {
            setErrorLastName(
              value === ''
                ? 'Last name is required'
                : isValidUsername(value)
                  ? ''
                  : 'Invalid last name format',
            );
            setShowFormatHints((hints) => ({
              ...hints,
              lastName: value !== '' && !isValidUsername(value),
            }));
          }}
        />
        {showFormatHints.lastName && !isValidUsername(lastName) && (
          <AppText className='text-sm text-slate-500'>
            Username must be between 3 and 20 characters long and can only
            contain letters, numbers, and underscores.
          </AppText>
        )}
      </View>
      <View className=''>
        <InputField
          icon='lock-closed'
          label='Password'
          placeholder='Enter your password'
          value={password}
          onChangeText={(onChangeText) => {
            setPassword(onChangeText);
            setShowFormatHints((hints) => ({ ...hints, password: false }));
          }}
          secureTextEntry={true}
          errorMessage={errorPassword}
          onBlurText={(value) => {
            setErrorPassword(
              value === ''
                ? 'Password is required'
                : isValidPassword(value)
                  ? ''
                  : 'Invalid password format',
            );
            setShowFormatHints((hints) => ({
              ...hints,
              password: value !== '' && !isValidPassword(value),
            }));
          }}
        />
        {showFormatHints.password && !isValidPassword(password) && (
          <AppText className='text-sm text-slate-500'>
            Password must be at least 8 characters long and contain at least one
            letter and one number. Only letters, numbers, periods, and commas
            are allowed.
          </AppText>
        )}
      </View>
      {errorRegister !== '' && (
        <ErrorText>{errorRegister}</ErrorText>
      )}
      <PrimaryButton
        disabled={
          email === '' ||
          password === '' ||
          firstName === '' ||
          lastName === '' ||
          !isValidEmail(email) ||
          !isValidPassword(password) ||
          !isValidUsername(firstName) ||
          !isValidUsername(lastName) ||
          isSubmitting
        }
        loading={isSubmitting}
        title='Signup'
        onPress={callRegisterApi}
      />
      <TouchableOpacity onPress={redirectToLogin}>
        <AppText className='text-base font-semibold text-rose-600 text-center'>
          Already have an account? <AppText className='text-rose-600'>Login</AppText>
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;
