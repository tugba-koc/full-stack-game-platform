import axios from 'axios';
import ENPOINTS from './constants';
import { v4 as uuidv4 } from 'uuid';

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
  const requestId = uuidv4();

   const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.REGISTER;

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
