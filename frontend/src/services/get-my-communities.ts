import axios from './api-client';
import * as SecureStore from 'expo-secure-store';
import ENPOINTS from './constants';

export type CommunitySummary = {
  id: string;
  communityName: string;
  ownerEmail: string;
};

const getMyCommunities = async () => {
  const token = await SecureStore.getItemAsync('token');
  if (!token) {
    throw new Error('Authentication token is missing');
  }

  const response = await axios.get<CommunitySummary[]>(
    process.env.EXPO_PUBLIC_API_URL + ENPOINTS.MY_COMMUNITIES,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return response.data;
};

export default getMyCommunities;
