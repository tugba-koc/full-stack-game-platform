import axios from './api-client';
import ENPOINTS from './constants';

export type UserProfile = {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
};

const getUser = async (token: string) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.USER_INFO;
  const response = await axios.get<UserProfile>(apiUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

export default getUser;
