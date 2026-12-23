import axios from './api-client';
import * as SecureStore from 'expo-secure-store';
import ENPOINTS from './constants';

export type ReceivedCommunityInvitation = {
  communityId: string;
  communityName: string;
  ownerEmail: string;
};

const getReceivedCommunityInvitations = async () => {
  const token = await SecureStore.getItemAsync('token');
  if (!token) {
    throw new Error('Authentication token is missing');
  }

  const response = await axios.get<ReceivedCommunityInvitation[]>(
    process.env.EXPO_PUBLIC_API_URL + ENPOINTS.RECEIVED_COMMUNITY_INVITATIONS,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return response.data;
};

export default getReceivedCommunityInvitations;
