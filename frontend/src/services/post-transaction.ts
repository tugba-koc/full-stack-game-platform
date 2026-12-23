import axios from './api-client';
import ENPOINTS from './constants';

export type ResponsibleGamingNotice = {
  riskLevel: 'NOTICE';
  reasonCodes: ['THREE_CONSECUTIVE_LOSSES'];
  enforcedAction: 'SHOW_WARNING';
  allowedActions: ['DISMISS'] | ['DISMISS', 'BACK_TO_HOME'];
  locale: 'en';
  popup: {
    title: string;
    body: string;
    supportSuggestions: ['DISMISS'] | ['DISMISS', 'BACK_TO_HOME'];
  };
  messageSource: 'COPILOT' | 'APPROVED_LOCAL';
};

export type PostTransactionResponse = {
  id?: string;
  gameId?: string;
  date?: string;
  gameWinning?: number;
  success?: boolean;
  responsibleGaming?: ResponsibleGamingNotice | null;
};

export const getResponsibleGamingNotice = async (transactionId: string, token: string) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.TRANSACTION;
  const response = await axios.post<ResponsibleGamingNotice>(
    `${apiUrl}/${encodeURIComponent(transactionId)}/responsible-gaming`,
    null,
    {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 10000,
    },
  );
  return response.data;
};

const postTransaction = async ({
  gameId,
  selectedNumber,
  date,
  token,
}: {
  gameId: string;
  selectedNumber: number;
  date: string;
  token?: string;
}) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL + ENPOINTS.TRANSACTION;

  try {
    const response = await axios.post<PostTransactionResponse>(
      apiUrl,
      { gameId, selectedNumber, date },
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
    return response.data;
  } catch (error) {
    console.error(`Error posting transaction at ${apiUrl}:`, error);
    throw error;
  }
};

export default postTransaction;
