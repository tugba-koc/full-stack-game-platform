import getTransactions, {
  GetTransactionsResponse,
  TransactionOrder,
  TRANSACTION_PAGE_SIZE,
} from '@/services/get-transactions';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';

const useGetTransactions = (includeBalanceContext = false) => {
  const [response, setResponse] = useState<GetTransactionsResponse | null>(null);
  const [order, setOrder] = useState<TransactionOrder>(includeBalanceContext ? 'asc' : 'desc');
  const [page, setPage] = useState(0);
  const [requestNumber, setRequestNumber] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError(null);

    const fetchTransactions = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');
        const result = await getTransactions(token ?? undefined, order, page, includeBalanceContext);
        if (!active) return;
        if (includeBalanceContext &&
          (typeof result.subsequentNetChange !== 'number' || !Number.isFinite(result.subsequentNetChange))) {
          throw new Error('Balance history context is missing');
        }
        const lastPage = Math.max(result.totalPages - 1, 0);
        if (page > lastPage) {
          setPage(lastPage);
          return;
        }
        setResponse(result);
        setHasLoaded(true);
        setIsLoading(false);
      } catch (fetchError) {
        if (!active) return;
        setError(fetchError);
        setIsLoading(false);
      }
    };

    void fetchTransactions();
    return () => { active = false; };
  }, [includeBalanceContext, order, page, requestNumber]);

  const pageCount = Math.max(response?.totalPages ?? 0, 1);
  const changeOrder = (nextOrder: TransactionOrder) => {
    if (nextOrder === order) return;
    setIsLoading(true);
    setPage(0);
    setOrder(nextOrder);
  };
  const previousPage = () => {
    if (page <= 0 || isLoading) return;
    setIsLoading(true);
    setPage(page - 1);
  };
  const nextPage = () => {
    if (page >= pageCount - 1 || isLoading) return;
    setIsLoading(true);
    setPage(page + 1);
  };
  const retry = () => {
    if (isLoading) return;
    setIsLoading(true);
    setRequestNumber((current) => current + 1);
  };

  return {
    transactions: response?.transaction ?? [],
    totalElements: response?.totalElements ?? 0,
    totalWins: response?.totalWins ?? 0,
    maxWinning: response?.maxWinning ?? 0,
    subsequentNetChange: response?.subsequentNetChange ?? null,
    page,
    pageSize: response?.size ?? TRANSACTION_PAGE_SIZE,
    pageCount,
    previousPage,
    nextPage,
    retry,
    isLoading,
    hasLoaded,
    error,
    order,
    setOrder: changeOrder,
  };
};

export default useGetTransactions;
