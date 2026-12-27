import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { clearSession } from '@/helper';

const REQUEST_TIMEOUT_MS = 10_000;

const apiClient = axios.create({ timeout: REQUEST_TIMEOUT_MS });
const pendingLogouts = new Map<string, Promise<void>>();

apiClient.interceptors.response.use(undefined, async (error: unknown) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    const authorization = error.config?.headers?.get('Authorization');
    const token =
      typeof authorization === 'string' && authorization.startsWith('Bearer ')
        ? authorization.slice('Bearer '.length)
        : null;

    if (token) {
      let logout = pendingLogouts.get(token);
      if (!logout) {
        logout = (async () => {
          const currentToken = await SecureStore.getItemAsync('token');
          if (currentToken === token) await clearSession();
        })();
        pendingLogouts.set(token, logout);
      }

      try {
        await logout;
      } catch (logoutError) {
        console.error('Error handling expired session:', logoutError);
      } finally {
        if (pendingLogouts.get(token) === logout) pendingLogouts.delete(token);
      }
    }
  }

  return Promise.reject(error);
});

export default apiClient;
