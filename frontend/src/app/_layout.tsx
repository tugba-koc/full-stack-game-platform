import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack initialRouteName='index'>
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
      <Stack.Screen
        name='games/[id]/index'
      />
      <Stack.Screen
        name='error'
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name='account/index.tsx'
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
