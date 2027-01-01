import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { AdminDashboard } from "@/types/admin";
import { ADMIN_API_ENDPOINTS } from "@/constants/admin";

export const ADMIN_DASHBOARD_QUERY_KEY = ["admin-dashboard"];

export const fetchAdminDashboard = async (): Promise<AdminDashboard> => {
  const { data } = await httpClient.get<ApiResponse<AdminDashboard>>(
    ADMIN_API_ENDPOINTS.DASHBOARD
  );
  return data.payload;
};
