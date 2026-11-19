import axios from './apiClient';
import ENPOINTS from './constants';

export type PostTransactionResponse = {
  id?: string;
  gameId?: string;
  date?: string;
  gameWinning?: number;
  success?: boolean;
};

const postTransaction = async ({
  gameId,
  selectedNumber,
  date,
  token,
}: {
  gameId: string;
  selectedNumber: number;
  date: string;
  token?: string;
}) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.TRANSACTION;

  try {
    const response = await axios.post<PostTransactionResponse>(
      apiUrl,
      { gameId, selectedNumber, date },
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
    return response.data;
  } catch (error) {
    console.error(`Error posting transaction at ${apiUrl}:`, error);
    throw error;
  }
};

export default postTransaction;
