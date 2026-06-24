import axios from 'axios';
import ENPOINTS from './constants';

const register = async ({
  email,
  password,
  firstName,
  lastName,
}: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) => {
  const requestId = Math.floor(Math.random() * 1000000);

  const apiUrl = 'http://192.168.1.150:8080' + ENPOINTS.REGISTER;

  try {
    const response = await axios.post(apiUrl, {
      email,
      password,
      firstName,
      lastName,
      requestId,
    });
    return response.data;
  } catch (error) {
    console.error(`Error registering user at ${apiUrl}:`, error);
    throw error;
  }
};

export default register;
