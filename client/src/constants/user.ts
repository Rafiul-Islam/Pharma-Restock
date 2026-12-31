export const USER_ROUTES = {
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  CHANGE_PASSWORD: "/change-password",
  CREATE_SHOP: "/shops/create",
  SHOP_DETAILS: (shopId: number) => `/shops/${shopId}`,
  SHOP_EMPLOYEES: (shopId: number) => `/shops/${shopId}/employees`,
  ADMIN_SHOPS: "/admin/shops",
  ADMIN_MEMBERS: "/admin/members",
};

export const SHOP_API_ENDPOINTS = {
  LIST: "/shops",
  CREATE: "/shops",
  DELETE: (shopId: number) => `/shops/${shopId}`,
  VERIFY: (shopId: number) => `/shops/${shopId}/verify`,
};

export const SHOP_MESSAGES = {
  CREATE: {
    SUCCESS: "Shop created successfully.",
    FAILURE: "Failed to create shop.",
  },
  DELETE: {
    CONFIRM_TITLE: "Delete shop?",
    CONFIRM_TEXT: "This action cannot be undone.",
    SUCCESS: "Shop deleted successfully.",
    FAILURE: "Failed to delete shop.",
  },
};
