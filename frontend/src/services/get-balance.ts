import axios from './api-client';
import ENPOINTS from './constants';

export type GetBalanceResponse = {
  userId: string;
  balance: number | string;
  id: string;
};

const getBalance = async (token: string) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.BALANCE;
  const response = await axios.get<GetBalanceResponse>(apiUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

export default getBalance;
