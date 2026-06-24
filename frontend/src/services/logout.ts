import axios from 'axios';
import ENPOINTS from './constants';

const logout = async () => {
  const apiUrl = 'http://192.168.1.150:8080' + ENPOINTS.LOGOUT;

  try {
    const response = await axios.post(apiUrl, {
        requestId: Math.floor(Math.random() * 1000000),
    });
    return response.data;
  } catch (error) {
    console.error(`Error logging out user at ${apiUrl}:`, error);
    throw error;
  }
};

export default logout;
