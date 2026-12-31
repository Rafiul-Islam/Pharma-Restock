import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Order } from "@/types/order";
import { ORDER_API_ENDPOINTS } from "@/constants/order";

export const ordersQueryKey = (shopId: number) => ["shops", shopId, "orders"];
export const orderQueryKey = (shopId: number, orderId: string) => [
  "shops",
  shopId,
  "orders",
  orderId,
];

export const fetchOrders = async (shopId: number): Promise<Order[]> => {
  const { data } = await httpClient.get<ApiResponse<Order[]>>(
    ORDER_API_ENDPOINTS.LIST(shopId)
  );
  return data.payload;
};

export const addOrder = async (shopId: number, title: string): Promise<Order> => {
  const { data } = await httpClient.post<ApiResponse<Order>>(
    ORDER_API_ENDPOINTS.ADD(shopId),
    { title }
  );
  return data.payload;
};

export const fetchOrder = async (shopId: number, orderId: string): Promise<Order> => {
  const { data } = await httpClient.get<ApiResponse<Order>>(
    ORDER_API_ENDPOINTS.DETAILS(shopId, orderId)
  );
  return data.payload;
};

export const deleteOrder = async (shopId: number, orderId: string): Promise<void> => {
  await httpClient.delete<ApiResponse<null>>(ORDER_API_ENDPOINTS.DELETE(shopId, orderId));
};

export const requestOrderApproval = async (shopId: number, orderId: string): Promise<void> => {
  await httpClient.post<ApiResponse<unknown>>(
    ORDER_API_ENDPOINTS.REQUEST_APPROVAL(shopId, orderId)
  );
};

export const sendOrderBackToDraft = async (shopId: number, orderId: string): Promise<void> => {
  await httpClient.post<ApiResponse<unknown>>(ORDER_API_ENDPOINTS.BACK_TO_DRAFT(shopId, orderId));
};

export const approveOrder = async (shopId: number, orderId: string): Promise<void> => {
  await httpClient.post<ApiResponse<unknown>>(ORDER_API_ENDPOINTS.APPROVE(shopId, orderId));
};

export const deliverOrder = async (shopId: number, orderId: string): Promise<void> => {
  await httpClient.post<ApiResponse<unknown>>(ORDER_API_ENDPOINTS.DELIVER(shopId, orderId));
};

export const clearOrderItems = async (shopId: number, orderId: string): Promise<void> => {
  await httpClient.delete<ApiResponse<unknown>>(ORDER_API_ENDPOINTS.CLEAR_ITEMS(shopId, orderId));
};

export interface UpdateOrderItemInput {
  medicineId: number;
  quantity: number;
}

export const updateOrderItems = async (
  shopId: number,
  orderId: string,
  medicines: UpdateOrderItemInput[]
): Promise<void> => {
  await httpClient.post<ApiResponse<unknown>>(
    ORDER_API_ENDPOINTS.UPDATE_ITEMS(shopId, orderId),
    { medicines }
  );
};
