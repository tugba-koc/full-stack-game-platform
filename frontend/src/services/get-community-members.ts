import axios from './api-client';
import * as SecureStore from 'expo-secure-store';
import ENPOINTS from './constants';

export type CommunityMember = {
  communityId: string;
  communityName: string;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  isManager: boolean;
  isCurrentUser: boolean;
};

const getCommunityMembers = async () => {
  const token = await SecureStore.getItemAsync('token');
  if (!token) {
    throw new Error('Authentication token is missing');
  }

  const response = await axios.get<CommunityMember[]>(
    process.env.EXPO_PUBLIC_API_URL + ENPOINTS.COMMUNITY_MEMBERS,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return response.data;
};

export default getCommunityMembers;
