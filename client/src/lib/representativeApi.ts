import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Representative, RepresentativeAddRequest } from "@/types/representative";
import { REPRESENTATIVE_API_ENDPOINTS } from "@/constants/representative";

export const representativesQueryKey = (shopId: number) => [
  "shops",
  shopId,
  "representatives",
];

export const fetchRepresentatives = async (shopId: number): Promise<Representative[]> => {
  const { data } = await httpClient.get<ApiResponse<Representative[]>>(
    REPRESENTATIVE_API_ENDPOINTS.LIST(shopId)
  );
  return data.payload;
};

export const addRepresentative = async (
  shopId: number,
  companyId: number,
  request: RepresentativeAddRequest
): Promise<Representative> => {
  const { data } = await httpClient.post<ApiResponse<Representative>>(
    REPRESENTATIVE_API_ENDPOINTS.ADD(shopId, companyId),
    request
  );
  return data.payload;
};
