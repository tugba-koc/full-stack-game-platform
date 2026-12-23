import axios from './api-client';
import ENPOINTS from './constants';

export type TransactionItem = {
  id: string;
  description: string;
  amount: number;
  date: string;
};

export type TransactionOrder = 'asc' | 'desc';

export type GetTransactionsResponse = {
  transaction: TransactionItem[];
  userId: string;
};

const getTransactions = async (
  token?: string,
  order: TransactionOrder = 'desc',
) => {
  const apiUrl = `${process.env.EXPO_PUBLIC_API_URL}${ENPOINTS.TRANSACTION}/${order}`;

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
