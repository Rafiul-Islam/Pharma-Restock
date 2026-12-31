export const MEDICINE_ROUTES = {
  LIST: "/admin/medicines",
  ADD: "/admin/medicines/add",
  EDIT: (medicineId: number) => `/admin/medicines/${medicineId}/edit`,
};

export const MEDICINE_API_ENDPOINTS = {
  LIST: "/medicines",
  COMPANIES: "/medicines/companies",
  CREATE: "/medicines",
  UPDATE: (medicineId: number) => `/medicines/${medicineId}`,
  DELETE: (medicineId: number) => `/medicines/${medicineId}`,
};

export const MEDICINE_MESSAGES = {
  ADD: {
    SUCCESS: "Medicine added successfully.",
    FAILURE: "Failed to add medicine.",
  },
  UPDATE: {
    SUCCESS: "Medicine updated successfully.",
    FAILURE: "Failed to update medicine.",
  },
  DELETE: {
    CONFIRM_TITLE: "Delete medicine?",
    CONFIRM_TEXT: "This action cannot be undone.",
    SUCCESS: "Medicine deleted successfully.",
    FAILURE: "Failed to delete medicine.",
  },
};
