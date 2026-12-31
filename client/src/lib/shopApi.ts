import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Shop, ShopCreateRequest } from "@/types/shop";
import { SHOP_API_ENDPOINTS } from "@/constants/user";

export const SHOPS_QUERY_KEY = ["shops"];
export const ADMIN_SHOPS_QUERY_KEY = ["admin-shops"];

export const fetchShops = async (): Promise<Shop[]> => {
  const { data } = await httpClient.get<ApiResponse<Shop[]>>(
    SHOP_API_ENDPOINTS.LIST
  );
  return data.payload;
};

export const createShop = async (data: ShopCreateRequest): Promise<Shop> => {
  const { data: response } = await httpClient.post<ApiResponse<Shop>>(
    SHOP_API_ENDPOINTS.CREATE,
    data
  );
  return response.payload;
};

export const deleteShop = async (shopId: number): Promise<void> => {
  await httpClient.delete<ApiResponse<null>>(SHOP_API_ENDPOINTS.DELETE(shopId));
};

export const verifyShop = async (shopId: number, verified: boolean): Promise<Shop> => {
  const { data } = await httpClient.patch<ApiResponse<Shop>>(
    SHOP_API_ENDPOINTS.VERIFY(shopId),
    { verified }
  );
  return data.payload;
};
