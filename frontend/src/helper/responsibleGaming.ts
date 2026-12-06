export type PopupCopy = { title: string; body: string };

const isAllowedActions = (value: unknown): value is string[] =>
  Array.isArray(value) &&
  value[0] === 'DISMISS' &&
  (value.length === 1 || (value.length === 2 && value[1] === 'BACK_TO_HOME'));

export const parseResponsibleGamingNotice = (value: string | undefined): PopupCopy | null => {
  if (!value) return null;
  try {
    const data: unknown = JSON.parse(value);
    if (
      typeof data === 'object' &&
      data !== null &&
      'enforcedAction' in data &&
      data.enforcedAction === 'SHOW_WARNING' &&
      'allowedActions' in data &&
      isAllowedActions(data.allowedActions) &&
      'locale' in data &&
      data.locale === 'en' &&
      'popup' in data &&
      typeof data.popup === 'object' &&
      data.popup !== null &&
      'title' in data.popup &&
      typeof data.popup.title === 'string' &&
      'body' in data.popup &&
      typeof data.popup.body === 'string' &&
      'supportSuggestions' in data.popup &&
      isAllowedActions(data.popup.supportSuggestions) &&
      data.popup.supportSuggestions.length === data.allowedActions.length
    ) {
      return { title: data.popup.title, body: data.popup.body };
    }
    console.error('Invalid responsible-gaming notice');
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.error('Invalid responsible-gaming notice JSON', error);
  }
  return null;
};
