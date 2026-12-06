// import { ROUTER } from '@/constants/router';
import { getTokens } from '@/services/auth/actions';
import { normalizeImageUrls } from '@/utils/normalizeImageUrls';
import axios, { type AxiosError, type AxiosInstance, type AxiosResponse } from 'axios';

export const BASE_URL = process.env.NEXT_PUBLIC_SEVER_API;
const BASE_TIMEOUT = 10000;

const setInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    async (config) => {
      const { accessToken, refreshToken } = await getTokens();
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      if (refreshToken) {
        config.headers['Refresh-Token'] = `Bearer ${refreshToken}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  instance.interceptors.response.use(
    (response) => {
      return normalizeImageUrls(response?.data);
    },
    (error) => {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          // if (typeof window !== 'undefined') {
          //   window.location.href = ROUTER.AUTH.LOGIN + '?redirect=' + window.location.pathname;
          // }
        }
      }
      return Promise.reject(error);
    },
  );

  return instance;
};

const axiosInstance = setInterceptors(
  axios.create({
    timeout: BASE_TIMEOUT,
    baseURL: BASE_URL,
    withCredentials: true,
  }),
);

interface ErrorType {
  errorClassName: string;
  message: string;
}

export default axiosInstance;

interface ErrorResponse {
  data: ErrorType;
  status: number;
  success: boolean;
}

interface SeverError extends Omit<AxiosError<ErrorResponse>, 'response'> {
  response: AxiosResponse<ErrorResponse>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isSeverError = (e: any): e is SeverError => {
  if (!e) return false;

  if (axios.isAxiosError(e)) {
    if (!e.response) return false;
    return (
      'data' in e.response && 'data' in e.response.data && 'status' in e.response.data && 'success' in e.response.data
    );
  }

  return false;
};
