import postTransaction from '@/services/postTransaction';
import * as SecureStore from 'expo-secure-store';
import { Href, useRouter } from 'expo-router';
import { useState } from 'react';

const usePostTransaction = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const postGameTransaction = async (selectedNumber: number) => {
    setIsLoading(true);

    try {
      const userId = await SecureStore.getItemAsync('userId');
      const token = await SecureStore.getItemAsync('token');

      if (!userId) {
        router.replace('/error' as Href);
        return;
      }

      return await postTransaction({
        userId, // TODO: remove it
        description: `Game selection: ${selectedNumber}`,
        amount: selectedNumber,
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
