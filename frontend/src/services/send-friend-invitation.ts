import axios from './api-client';
import * as SecureStore from 'expo-secure-store';
import ENPOINTS from './constants';

const sendFriendInvitation = async (communityId: string, email: string) => {
  const token = await SecureStore.getItemAsync('token');
  const apiUrl = `${process.env.EXPO_PUBLIC_API_URL}${ENPOINTS.COMMUNITIES}/${encodeURIComponent(communityId)}/invite`;

  if (!token) {
    throw new Error('Authentication token is missing');
  }

  await axios.post(
    apiUrl,
    { email },
    { headers: { Authorization: `Bearer ${token}` } },
  );
};

export default sendFriendInvitation;
