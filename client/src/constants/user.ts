export const USER_ROUTES = {
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  CHANGE_PASSWORD: "/change-password",
  CREATE_SHOP: "/shops/create",
  SHOP_DETAILS: (shopId: number) => `/shops/${shopId}`,
  SHOP_EMPLOYEES: (shopId: number) => `/shops/${shopId}/employees`,
  ADMIN_SHOPS: "/admin/shops",
  ADMIN_MEMBERS: "/admin/members",
  ADMIN_USERS: "/admin/users",
  ADMIN_MEDICINE_COMPANIES: "/admin/medicine-companies",
  ADMIN_MEDICINES: "/admin/medicines",
};

export const USER_API_ENDPOINTS = {
  LIST_ONLY: "/users/only",
  VERIFY: (userId: number) => `/users/${userId}/verify`,
};

export const USER_MESSAGES = {
  VERIFY: {
    CONFIRM_TITLE: "Verify user?",
    CONFIRM_TEXT: "This will mark the user's account as verified.",
    SUCCESS: "User verified successfully.",
    FAILURE: "Failed to verify user.",
  },
  REVOKE_VERIFY: {
    CONFIRM_TITLE: "Revoke verification?",
    CONFIRM_TEXT: "This will mark the user's account as unverified.",
    SUCCESS: "User verification revoked successfully.",
    FAILURE: "Failed to revoke user verification.",
  },
};

export const SHOP_API_ENDPOINTS = {
  LIST: "/shops",
  SYSTEM_LIST: "/shops/system",
  CREATE: "/shops",
  DELETE: (shopId: number) => `/shops/${shopId}`,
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
