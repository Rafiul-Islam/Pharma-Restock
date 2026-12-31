export const EMPLOYEE_API_ENDPOINTS = {
  LIST: (shopId: number) => `/shops/${shopId}/employees`,
  REMOVE: (shopId: number, employeeId: number) => `/shops/${shopId}/employee/${employeeId}`,
};

export const EMPLOYEE_ROUTES = {
  LIST: (shopId: number) => `/shops/${shopId}/employees`,
};

export const EMPLOYEE_MESSAGES = {
  REMOVE: {
    CONFIRM_TITLE: "Remove employee?",
    CONFIRM_TEXT: "This will revoke their access to this shop.",
    SUCCESS: "Employee removed successfully.",
    FAILURE: "Failed to remove employee.",
  },
};
