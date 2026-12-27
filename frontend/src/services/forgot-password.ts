import axios from './api-client';
import ENPOINTS from './constants';
import { v4 as uuidv4 } from 'uuid';

const forgotPassword = async ({
  email,
  password,
  confirmPassword,
}: {
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  const requestId = uuidv4();

  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.FORGOT_PASSWORD;

  try {
    const response = await axios.post(apiUrl, {
      email,
      password,
      confirmPassword,
      requestId,
    });

    return response.data;
  } catch (error) {
    console.error(`Error resetting password at ${apiUrl}:`, error);
    throw error;
  }
};

export default forgotPassword;
