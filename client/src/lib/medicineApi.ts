import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Medicine, MedicineRequest } from "@/types/medicine";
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

export const addMedicine = async (request: MedicineRequest): Promise<Medicine> => {
  const { data } = await httpClient.post<ApiResponse<Medicine>>(
    MEDICINE_API_ENDPOINTS.CREATE,
    request
  );
  return data.payload;
};

export const updateMedicine = async (
  medicineId: number,
  request: MedicineRequest
): Promise<Medicine> => {
  const { data } = await httpClient.put<ApiResponse<Medicine>>(
    MEDICINE_API_ENDPOINTS.UPDATE(medicineId),
    request
  );
  return data.payload;
};

export const deleteMedicine = async (medicineId: number): Promise<void> => {
  await httpClient.delete<ApiResponse<null>>(MEDICINE_API_ENDPOINTS.DELETE(medicineId));
};

export const fetchMedicineCompanies = async (): Promise<MedicineCompany[]> => {
  const { data } = await httpClient.get<ApiResponse<MedicineCompany[]>>(
    MEDICINE_API_ENDPOINTS.COMPANIES
  );
  return data.payload;
};
