export const ORDER_API_ENDPOINTS = {
  LIST: (shopId: number) => `/shops/${shopId}/medicine-restock-carts`,
  ADD: (shopId: number) => `/shops/${shopId}/medicine-restock-carts`,
  DETAILS: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}`,
  DELETE: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}`,
  UPDATE_ITEMS: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/medicines`,
  CLEAR_ITEMS: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/medicines`,
  REQUEST_APPROVAL: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/pending`,
  BACK_TO_DRAFT: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/draft`,
  APPROVE: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/approve`,
  DELIVER: (shopId: number, orderId: string) =>
    `/shops/${shopId}/medicine-restock-carts/${orderId}/delivery`,
};

// The backend returns the status *label* (see medicine_restock_order_statuses
// seed data), not the enum name, so these must match the label strings exactly.
export const ORDER_STATUS = {
  DRAFT: "Draft",
  PENDING: "Pending Approval",
  APPROVED: "Approved",
  CANCELLED: "Cancelled",
  DELIVERED: "Delivered",
} as const;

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
  REQUEST_APPROVAL: {
    CONFIRM_TITLE: "Ask for approval?",
    CONFIRM_TEXT: "This will submit the order for approval. You won't be able to edit it afterwards.",
    SUCCESS: "Order sent for approval.",
    FAILURE: "Failed to send order for approval.",
  },
  BACK_TO_DRAFT: {
    CONFIRM_TITLE: "Send back to draft?",
    CONFIRM_TEXT: "This will withdraw the order from approval so it can be edited again.",
    SUCCESS: "Order sent back to draft.",
    FAILURE: "Failed to send order back to draft.",
  },
  APPROVE: {
    CONFIRM_TITLE: "Approve this order?",
    CONFIRM_TEXT: "This will approve the order for delivery.",
    SUCCESS: "Order approved.",
    FAILURE: "Failed to approve order.",
  },
  DELIVER: {
    CONFIRM_TITLE: "Deliver to company?",
    CONFIRM_TEXT: "This will send the order to the company for delivery.",
    SUCCESS: "Order sent for delivery.",
    FAILURE: "Failed to send order for delivery.",
  },
  CLEAR_ITEMS: {
    CONFIRM_TITLE: "Clear all items?",
    CONFIRM_TEXT: "This will remove every medicine from this order. This action cannot be undone.",
    SUCCESS: "All items cleared from the order.",
    FAILURE: "Failed to clear items from the order.",
  },
};
