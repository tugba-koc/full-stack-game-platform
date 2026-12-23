import { Href, router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';

const isValidEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidUsername = (username: string) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

const isValidPassword = (password: string) => {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d.,]{8,}$/;
  return passwordRegex.test(password);
};

const setItemToSecureStore = async (key: string, value: string) => {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.error(`Error storing ${key}:`, error);
  }
};

const clearSession = async (destination: Href = '/auth/login' as Href) => {
  try {
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('userId');
    await SecureStore.deleteItemAsync('firstName');
    router.replace(destination);
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

export {
  isValidEmail,
  isValidUsername,
  isValidPassword,
  setItemToSecureStore,
  clearSession,
};
