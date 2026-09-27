import axios from 'axios';
import ENPOINTS from './constants';

export type PostTransactionResponse = {
  id: string;
  description: string;
  amount: number;
  date: string;
};

const postTransaction = async ({
  userId,
  description,
  amount,
  date,
  token,
}: {
  userId: string;
  description: string;
  amount: number;
  date: string;
  token?: string;
}) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.TRANSACTION_POST;

  try {
    const response = await axios.post<PostTransactionResponse>(
      apiUrl,
      { userId, description, amount, date },
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
    return response.data;
  } catch (error) {
    console.error(`Error posting transaction at ${apiUrl}:`, error);
    throw error;
  }
};

export default postTransaction;
