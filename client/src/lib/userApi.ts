import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Member } from "@/types/member";
import { USER_API_ENDPOINTS } from "@/constants/user";

export const USERS_ONLY_QUERY_KEY = ["users", "only"];

export const fetchOnlyUsers = async (): Promise<Member[]> => {
  const { data } = await httpClient.get<ApiResponse<Member[]>>(USER_API_ENDPOINTS.LIST_ONLY);
  return data.payload;
};

export const toggleUserVerification = async (userId: number): Promise<boolean> => {
  const { data } = await httpClient.put<ApiResponse<null>>(USER_API_ENDPOINTS.VERIFY(userId));
  return data.success;
};
