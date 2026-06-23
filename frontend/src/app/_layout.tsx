import { Stack } from 'expo-router';
import '../global.css';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <Stack
      initialRouteName='index'
    >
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
    </Stack>
  );
}
