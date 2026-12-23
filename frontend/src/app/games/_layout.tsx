import { AnimatedBackground } from '@/components/partials';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import styles from './games-layout.styles';

const GamesLayout = () => {
  return (
    <View style={styles.screen}>
      <AnimatedBackground />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: 'transparent' },
        }}
      >
        <Stack.Screen name='lotto-royale' />
      </Stack>
    </View>
  );
};

export default GamesLayout;
