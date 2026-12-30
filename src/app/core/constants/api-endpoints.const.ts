export const API = {
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    me: '/auth/me',
    adminLogin: '/auth/admin/login',
    register: '/auth/register',
    otpRequest: '/auth/otp/request',
    otpVerify: '/auth/otp/verify',
    forgotPassword: '/auth/forgot-password',
  },
  posts: '/posts',
} as const;
