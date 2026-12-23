import postTransaction, { PostTransactionResponse } from '@/services/post-transaction';
import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';

const usePostTransaction = () => {
  const [isLoading, setIsLoading] = useState(false);

  const postGameTransaction = async (selectedNumber: number, id: string): Promise<PostTransactionResponse> => {
    setIsLoading(true);

    try {
      const token = await SecureStore.getItemAsync('token');

      return await postTransaction({
        gameId: id,
        selectedNumber,
        date: new Date().toISOString(),
        token: token ?? undefined,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, postGameTransaction };
};

export default usePostTransaction;
