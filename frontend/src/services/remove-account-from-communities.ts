import axios from './api-client';
import ENPOINTS from './constants';

const removeAccountFromCommunities = async (token: string) => {
  await axios.delete(
    process.env.EXPO_PUBLIC_API_URL + ENPOINTS.REMOVE_ACCOUNT_FROM_COMMUNITIES,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
};

export default removeAccountFromCommunities;
