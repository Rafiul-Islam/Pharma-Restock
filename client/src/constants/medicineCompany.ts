export const MEDICINE_COMPANY_API_ENDPOINTS = {
  LIST: "/medicines/companies",
  CREATE: "/medicines/companies",
  UPDATE: (medicineCompanyId: number) => `/medicines/companies/${medicineCompanyId}`,
  DELETE: (medicineCompanyId: number) => `/medicines/companies/${medicineCompanyId}`,
};

export const MEDICINE_COMPANY_ROUTES = {
  LIST: "/admin/medicine-companies",
  ADD: "/admin/medicine-companies/add",
  EDIT: (medicineCompanyId: number) => `/admin/medicine-companies/${medicineCompanyId}/edit`,
};

export const MEDICINE_COMPANY_MESSAGES = {
  ADD: {
    SUCCESS: "Medicine company added successfully.",
    FAILURE: "Failed to add medicine company.",
  },
  UPDATE: {
    SUCCESS: "Medicine company updated successfully.",
    FAILURE: "Failed to update medicine company.",
  },
  DELETE: {
    CONFIRM_TITLE: "Delete medicine company?",
    CONFIRM_TEXT: "This action cannot be undone.",
    SUCCESS: "Medicine company deleted successfully.",
    FAILURE: "Failed to delete medicine company.",
  },
};
