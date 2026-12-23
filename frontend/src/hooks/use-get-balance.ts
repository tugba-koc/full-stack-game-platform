import getBalance from '@/services/get-balance';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';

const useGetBalance = () => {
  const [balance, setBalance] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchBalance = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');
        if (!token) return;

        const response = await getBalance(token);
        const currentBalance = Number(response.balance);

        if (isActive && Number.isFinite(currentBalance)) {
          setBalance(currentBalance);
        }
      } catch {
        if (isActive) setBalance(null);
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    void fetchBalance();
    return () => {
      isActive = false;
    };
  }, []);

  return { balance, isLoading };
};

export default useGetBalance;
