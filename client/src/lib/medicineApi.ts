import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Medicine } from "@/types/medicine";
import { MedicineCompany } from "@/types/medicineCompany";
import { MEDICINE_API_ENDPOINTS } from "@/constants/medicine";

export const MEDICINES_QUERY_KEY = ["medicines"];
export const MEDICINES_STALE_TIME = 24 * 60 * 60 * 1000;
export const MEDICINE_COMPANIES_QUERY_KEY = ["medicine-companies"];
export const MEDICINE_COMPANIES_STALE_TIME = 24 * 60 * 60 * 1000;

export const fetchMedicines = async (): Promise<Medicine[]> => {
  const { data } = await httpClient.get<ApiResponse<Medicine[]>>(MEDICINE_API_ENDPOINTS.LIST);
  return data.payload;
};

export const fetchMedicineCompanies = async (): Promise<MedicineCompany[]> => {
  const { data } = await httpClient.get<ApiResponse<MedicineCompany[]>>(
    MEDICINE_API_ENDPOINTS.COMPANIES
  );
  return data.payload;
};
