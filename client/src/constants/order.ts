export const ORDER_API_ENDPOINTS = {
  LIST: (shopId: number) => `/shops/${shopId}/medicine-restock-carts`,
  ADD: (shopId: number) => `/shops/${shopId}/medicine-restock-carts`,
  DETAILS: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}`,
  DELETE: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}`,
  UPDATE_ITEMS: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/medicines`,
};

export const ORDER_ROUTES = {
  ADD: (shopId: number) => `/shops/${shopId}/orders/add`,
  DETAILS: (shopId: number, orderId: string) => `/shops/${shopId}/orders/${orderId}`,
  EDIT: (shopId: number, orderId: string) => `/shops/${shopId}/orders/${orderId}?edit=true`,
};

export const ORDER_MESSAGES = {
  ADD: {
    SUCCESS: "Order created successfully.",
    FAILURE: "Failed to create order.",
  },
  DELETE: {
    CONFIRM_TITLE: "Delete order?",
    CONFIRM_TEXT: "This action cannot be undone.",
    SUCCESS: "Order deleted successfully.",
    FAILURE: "Failed to delete order.",
  },
  UPDATE: {
    SUCCESS: "Order updated successfully.",
    FAILURE: "Failed to update order.",
  },
};
