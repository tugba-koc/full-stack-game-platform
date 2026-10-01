import { AnimatedBackground } from '@/components/partials';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GamesLayout = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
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
    </SafeAreaView>
  );
};

export default GamesLayout;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#08090b',
  },
});
