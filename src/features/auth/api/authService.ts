import { apiClient } from '@/services/api/apiClient';
import { LoginFormValues, RegisterFormValues, OtpFormValues } from '../schemas/authSchemas';

export const authService = {
  login: async (data: LoginFormValues) => {
    // Adjust response type based on your actual backend return
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterFormValues) => {
    const response = await apiClient.post('/auth/signup', data);
    return response.data;
  },

  verifyEmail: async (data: OtpFormValues) => {
    const response = await apiClient.post('/auth/verify-email', data);
    return response.data;
  },
};
