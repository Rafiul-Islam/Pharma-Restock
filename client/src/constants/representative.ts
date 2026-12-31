export const REPRESENTATIVE_API_ENDPOINTS = {
  LIST: (shopId: number) => `/shops/${shopId}/representatives`,
  ADD: (shopId: number, companyId: number) =>
    `/shops/${shopId}/medicine-companies/${companyId}/representative`,
};

export const REPRESENTATIVE_ROUTES = {
  ADD: (shopId: number) => `/shops/${shopId}/representatives/add`,
};

export const REPRESENTATIVE_MESSAGES = {
  ADD: {
    SUCCESS: "Representative added successfully.",
    FAILURE: "Failed to add representative.",
  },
};
