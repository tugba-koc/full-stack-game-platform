import getTransactions, {
  TransactionItem,
  TransactionOrder,
} from '@/services/get-transactions';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useEffect, useState } from 'react';

const useGetTransactions = () => {
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [order, setOrder] = useState<TransactionOrder>('desc');
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = await SecureStore.getItemAsync('token');
      const response = await getTransactions(token ?? undefined, order);
      setTransactions(response.transaction);
      setHasLoaded(true);
    } catch (fetchError) {
      setError(fetchError);
    } finally {
      setIsLoading(false);
    }
  }, [order]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return {
    transactions,
    isLoading,
    hasLoaded,
    error,
    order,
    setOrder,
    refetch: fetchTransactions,
  };
};

export default useGetTransactions;
