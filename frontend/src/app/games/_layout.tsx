import { AnimatedBackground } from '@/components/partials';
import { Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#08090b',
  },
});
