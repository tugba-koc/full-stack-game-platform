import { AnimatedBackground } from '@/components/partials';
import { Slot } from 'expo-router';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GamesLayout = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <AnimatedBackground />
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <Slot />
      </ScrollView>
    </SafeAreaView>
  );
};

export default GamesLayout;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6efe5',
  },
});
