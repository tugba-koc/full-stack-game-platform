import getTransactions, { TransactionItem } from '@/services/getTransactions';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useEffect, useState } from 'react';

const useGetTransactions = () => {
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = await SecureStore.getItemAsync('token');
      const response = await getTransactions(token ?? undefined);
      setTransactions(response.transaction);
    } catch (fetchError) {
      setError(fetchError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return { transactions, isLoading, error, refetch: fetchTransactions };
};

export default useGetTransactions;
