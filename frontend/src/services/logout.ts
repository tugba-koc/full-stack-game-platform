import axios from './api-client';
import ENPOINTS from './constants';
import { v4 as uuidv4 } from 'uuid';

const logout = async () => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.LOGOUT;

  try {
    const response = await axios.post(apiUrl, {
      requestId: uuidv4(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error logging out user at ${apiUrl}:`, error);
    throw error;
  }
};

export default logout;
