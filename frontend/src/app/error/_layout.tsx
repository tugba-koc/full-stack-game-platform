import ErrorScreen from '@/components/screens/error/Error';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ErrorLayout() {
  return (
    <SafeAreaView className='flex-1 justify-center bg-white'>
      <ErrorScreen />
    </SafeAreaView>
  );
}
