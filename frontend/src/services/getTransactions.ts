import axios from 'axios';
import ENPOINTS from './constants';

export type TransactionItem = {
  id: string;
  description: string;
  amount: number;
  date: string;
};

export type GetTransactionsResponse = {
  transaction: TransactionItem[];
  userId: string;
};

const getTransactions = async (token?: string) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.TRANSACTION;

  try {
    const response = await axios.get<GetTransactionsResponse>(
      apiUrl,
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
    return response.data;
  } catch (error) {
    console.error(`Error fetching transactions at ${apiUrl}:`, error);
    throw error;
  }
};

export default getTransactions;
