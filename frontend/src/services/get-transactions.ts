import axios from './api-client';
import ENPOINTS from './constants';

export type TransactionItem = {
  id: string;
  description: string;
  amount: number;
  date: string;
};

export type TransactionOrder = 'asc' | 'desc';

export const TRANSACTION_PAGE_SIZE = 15;

export type GetTransactionsResponse = {
  transaction: TransactionItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  totalWins: number;
  maxWinning: number;
  subsequentNetChange: number | null;
};

const getTransactions = async (
  token?: string,
  order: TransactionOrder = 'desc',
  page = 0,
  includeBalanceContext = false,
) => {
  const apiUrl = `${process.env.EXPO_PUBLIC_API_URL}${ENPOINTS.TRANSACTION}/page`;

  try {
    const response = await axios.get<GetTransactionsResponse>(
      apiUrl,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        params: { order, page, size: TRANSACTION_PAGE_SIZE, includeBalanceContext },
      },
    );
    return response.data;
  } catch (error) {
    console.error(`Error fetching transactions at ${apiUrl}:`, error);
    throw error;
  }
};

export default getTransactions;
