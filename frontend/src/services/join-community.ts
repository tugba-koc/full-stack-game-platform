import axios from './api-client';
import * as SecureStore from 'expo-secure-store';

const joinCommunity = async (communityId: string) => {
  const token = await SecureStore.getItemAsync('token');
  if (!token) {
    throw new Error('Authentication token is missing');
  }

  await axios.post(
    `${process.env.EXPO_PUBLIC_API_URL}/api/community/${encodeURIComponent(communityId)}/join`,
    undefined,
    { headers: { Authorization: `Bearer ${token}` } },
  );
};

export default joinCommunity;
