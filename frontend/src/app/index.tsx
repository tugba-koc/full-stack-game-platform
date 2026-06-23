import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { UI_PAGES } from '@/components/screens/constants';

export default function HomeScreen() {
  return (
    <View className='flex-1 justify-center bg-white'>
      <Text>
        Welcome{' '}
        <Link className='text-red-500 flex items-center' href={UI_PAGES.LOGIN}>
          Go To Auth screen{' '}
          <Ionicons
            className='mt-[4px]'
            name='arrow-forward'
            size={16}
            color='red'
            style={{ marginRight: 6 }}
          />
        </Link>
      </Text>
    </View>
  );
}
