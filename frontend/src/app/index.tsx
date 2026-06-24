import { Link } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { UI_PAGES } from '@/components/screens/constants';
import { useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

export default function HomeScreen() {
  const [token, setToken] = useState('');

  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await SecureStore.getItemAsync('token');
      setToken(storedToken);
    };

    loadToken();
  }, []);

  const callLogoutApi = async () => {
    try {
      await SecureStore.deleteItemAsync('token');
      await SecureStore.deleteItemAsync('firstName');
      setToken('');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  }

  if (token) {
    console.log('Token exists:', token);
    return (
      <View className='flex-1 justify-center bg-white px-6'>
        <TouchableOpacity onPress={callLogoutApi}>
          <Text className='text-base font-semibold text-rose-600'>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className='flex-1 justify-center bg-white px-6 gap-10'>
      <Link className='text-red-500 flex items-center' href={UI_PAGES.LOGIN}>
        Login
        <Ionicons
          className='mt-[4px]'
          name='arrow-forward'
          size={16}
          color='red'
          style={{ marginRight: 6 }}
        />
      </Link>

      <Link className='text-red-500 flex items-center' href={UI_PAGES.REGISTER}>
        Register
        <Ionicons
          className='mt-[4px]'
          name='arrow-forward'
          size={16}
          color='red'
          style={{ marginRight: 6 }}
        />
      </Link>
    </View>
  );
}
