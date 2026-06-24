import axios from 'axios';
import ENPOINTS from './constants';

const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const requestId = Math.floor(Math.random() * 1000000);

  const apiUrl = 'http://192.168.1.150:8080' + ENPOINTS.LOGIN;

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
