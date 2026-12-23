import getUser, { UserProfile } from '@/services/get-user';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';

const useGetUser = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let isActive = true;

    const fetchUser = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        const userProfile = await getUser(token);
        if (isActive) {
          setUser(userProfile);
          setError(null);
        }
      } catch (error) {
        console.error('Failed to fetch current user:', error);
        if (isActive) setError(error);
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    void fetchUser();
    return () => {
      isActive = false;
    };
  }, []);

  return { user, isLoading, error };
};

export default useGetUser;
