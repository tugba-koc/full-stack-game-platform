import getBalance from '@/services/get-balance';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';
import { Alert } from 'react-native';

const ENTRY_FEE = 5;

const useCheckGameBalance = () => {
  const [isCheckingBalance, setIsCheckingBalance] = useState(false);

  const checkGameBalance = async () => {
    if (isCheckingBalance) return false;

    setIsCheckingBalance(true);
    try {
      const token = await SecureStore.getItemAsync('token');
      if (!token) {
        Alert.alert(
          'Sign in required',
          'Sign in to check your balance and play.',
        );
        return false;
      }

      const { balance } = await getBalance(token);
      const currentBalance = Number(balance);

      if (!Number.isFinite(currentBalance)) {
        Alert.alert(
          'Balance unavailable',
          'Your balance could not be verified.',
        );
        return false;
      }

      if (currentBalance < ENTRY_FEE) {
        Alert.alert(
          'Insufficient balance',
          `You need at least ${ENTRY_FEE} credits to play. Your balance is ${currentBalance}.`,
        );
        return false;
      }

      return true;
    } catch (error) {
      if (!axios.isAxiosError(error) || error.response?.status !== 401) {
        Alert.alert('Unable to check balance', 'Please try again in a moment.');
      }
      console.error('Failed to check balance before starting game:', error);
      return false;
    } finally {
      setIsCheckingBalance(false);
    }
  };

  return { isCheckingBalance, checkGameBalance };
};

export default useCheckGameBalance;
