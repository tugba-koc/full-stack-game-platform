import axios from './api-client';
import ENPOINTS from './constants';
import { v4 as uuidv4 } from 'uuid';

const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const requestId = uuidv4();

  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.LOGIN;

  try {
    const response = await axios.post(apiUrl, {
      email,
      password,
      requestId,
    });
    return response.data;
  } catch (error) {
    console.error(`Error logging in user at ${apiUrl}:`, error);
    throw error;
  }
};

export default login;
