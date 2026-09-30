import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native';

export default function CommunityTab() {
  return (
    <SafeAreaView className='flex-1 items-center justify-center bg-[#f6efe5]'>
      <Text className='text-2xl font-bold text-[#1f1b17]'>Community</Text>
    </SafeAreaView>
  );
}
