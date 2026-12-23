import axios from './api-client';
import * as SecureStore from 'expo-secure-store';
import ENPOINTS from './constants';
import type { CommunitySummary } from './get-my-communities';

const createCommunity = async (communityName: string) => {
  const token = await SecureStore.getItemAsync('token');
  if (!token) {
    throw new Error('Authentication token is missing');
  }

  const response = await axios.post<CommunitySummary>(
    process.env.EXPO_PUBLIC_API_URL + ENPOINTS.COMMUNITIES,
    { communityName },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return response.data;
};

export default createCommunity;
