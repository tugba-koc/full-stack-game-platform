import axios from './api-client';
import ENPOINTS from './constants';

const deleteAccount = async (token: string) => {
  await axios.delete(process.env.EXPO_PUBLIC_API_URL + ENPOINTS.DELETE_ACCOUNT, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export default deleteAccount;
