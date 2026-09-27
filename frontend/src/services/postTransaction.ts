import axios from 'axios';
import ENPOINTS from './constants';

export type PostTransactionResponse = {
  id: string;
  description: string;
  amount: number;
  date: string;
};

const postTransaction = async ({
  gameId,
  description,
  amount,
  date,
  token,
}: {
  gameId: string;
  description: string;
  amount: number;
  date: string;
  token?: string;
}) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.TRANSACTION_POST;

  try {
    const response = await axios.post<PostTransactionResponse>(
      apiUrl,
      { gameId, description, amount, date },
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
    return response.data;
  } catch (error) {
    console.error(`Error posting transaction at ${apiUrl}:`, error);
    throw error;
  }
};

export default postTransaction;
