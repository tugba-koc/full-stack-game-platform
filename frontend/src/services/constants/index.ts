const ENPOINTS = {
  REGISTER: '/api/auth/user/register',
  LOGIN: '/api/auth/user/login',
  FORGOT_PASSWORD: '/api/auth/user/forgot-password',
  USER_INFO: '/api/auth/user/user-info',
  DELETE_ACCOUNT: '/api/auth/user/account',
  COMMUNITIES: '/api/community',
  REMOVE_ACCOUNT_FROM_COMMUNITIES: '/api/community/account',
  MY_COMMUNITIES: '/api/community/mine',
  COMMUNITY_MEMBERS: '/api/community/members',
  RECEIVED_COMMUNITY_INVITATIONS: '/api/community/received-invitations',
  TRANSACTION: '/api/v1/transaction',
  BALANCE: '/api/v1/balance',
  LOGOUT: '/api/auth/user/logout',
};

export default ENPOINTS;
