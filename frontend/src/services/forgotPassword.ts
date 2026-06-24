import axios from 'axios';
import ENPOINTS from './constants';

const forgotPassword = async ({
  email,
  password,
  confirmPassword,
}: {
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  const requestId = Math.floor(Math.random() * 1000000);

  const apiUrl = 'http://192.168.1.150:8080' + ENPOINTS.FORGOT_PASSWORD;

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
