import { ROLES } from "@/constants/role";

export const EMPLOYEE_API_ENDPOINTS = {
  LIST: (shopId: number) => `/shops/${shopId}/employees`,
  ADD: (shopId: number) => `/shops/${shopId}/employee`,
  REMOVE: (shopId: number, employeeId: number) => `/shops/${shopId}/employee/${employeeId}`,
  UPDATE_ROLES: (employeeId: number) => `/users/${employeeId}/roles`,
};

export const EMPLOYEE_ROUTES = {
  LIST: (shopId: number) => `/shops/${shopId}/employees`,
  ADD: (shopId: number) => `/shops/${shopId}/employees/add`,
  EDIT: (shopId: number, employeeId: number) => `/shops/${shopId}/employees/${employeeId}/edit`,
};

export const EMPLOYEE_ROLE_OPTIONS = [
  { value: ROLES.SHOP_OWNER, label: "Shop Owner" },
  { value: ROLES.SHOP_MANAGER, label: "Shop Manager" },
  { value: ROLES.SHOP_SALESPERSON_MANAGER, label: "Shop Salesperson Manager" },
  { value: ROLES.SHOP_SALESPERSON, label: "Shop Salesperson" },
];

export const EMPLOYEE_MESSAGES = {
  ADD: {
    SUCCESS: "Employee added successfully.",
    FAILURE: "Failed to add employee.",
  },
  UPDATE: {
    SUCCESS: "Employee updated successfully.",
    FAILURE: "Failed to update employee.",
  },
  REMOVE: {
    CONFIRM_TITLE: "Remove employee?",
    CONFIRM_TEXT: "This will revoke their access to this shop.",
    SUCCESS: "Employee removed successfully.",
    FAILURE: "Failed to remove employee.",
  },
};
