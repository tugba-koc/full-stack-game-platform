import 'react-native-get-random-values';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import '../global.css';
import '@/i18n';

export default function RootLayout() {
  return (
    <GestureHandlerRootView className='flex-1'>
      <Stack initialRouteName='index'>
        <Stack.Screen
          name='(tabs)'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/login'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='index'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/register'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/forgot-password'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/welcome'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='games'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen name='games/lotto-royale/index' />
        <Stack.Screen
          name='error/index'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='account/index'
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
