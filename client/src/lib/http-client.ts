import axios, {AxiosError} from "axios";
import {getSession} from "next-auth/react";

interface ErrorResponse {
  error?: string;
  message?: string;
}

// Create an Axios instance with default settings
const httpClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL
});

// Request interceptor to add tokens to headers
httpClient.interceptors.request.use(
  async (config) => {
    if (typeof window !== "undefined") {
      const session = await getSession();
      if (session?.user?.accessToken) config.headers['Authorization'] = `Bearer ${session?.user?.accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (e.g., for handling errors)
httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    return Promise.reject(error);
  }
);

export default httpClient;

export const isAxiosError = (error: unknown): error is AxiosError<ErrorResponse> => {
  return axios.isAxiosError(error);
};