import { Stack } from 'expo-router';

const GameLayout = () => (
  <Stack
    screenOptions={{
      headerShown: false,
      animation: 'slide_from_right',
      contentStyle: { backgroundColor: 'transparent' },
    }}
  >
    <Stack.Screen name='index' />
    <Stack.Screen name='result' />
  </Stack>
);

export default GameLayout;