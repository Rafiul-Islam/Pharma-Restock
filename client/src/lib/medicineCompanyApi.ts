import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { MedicineCompany, MedicineCompanyRequest } from "@/types/medicineCompany";
import { MEDICINE_COMPANY_API_ENDPOINTS } from "@/constants/medicineCompany";

export const MEDICINE_COMPANIES_QUERY_KEY = ["medicine-companies"];

export const fetchMedicineCompanies = async (): Promise<MedicineCompany[]> => {
  const { data } = await httpClient.get<ApiResponse<MedicineCompany[]>>(
    MEDICINE_COMPANY_API_ENDPOINTS.LIST
  );
  return data.payload;
};

export const addMedicineCompany = async (
  request: MedicineCompanyRequest
): Promise<MedicineCompany> => {
  const { data } = await httpClient.post<ApiResponse<MedicineCompany>>(
    MEDICINE_COMPANY_API_ENDPOINTS.CREATE,
    request
  );
  return data.payload;
};

export const updateMedicineCompany = async (
  medicineCompanyId: number,
  request: MedicineCompanyRequest
): Promise<MedicineCompany> => {
  const { data } = await httpClient.put<ApiResponse<MedicineCompany>>(
    MEDICINE_COMPANY_API_ENDPOINTS.UPDATE(medicineCompanyId),
    request
  );
  return data.payload;
};

export const deleteMedicineCompany = async (medicineCompanyId: number): Promise<void> => {
  await httpClient.delete<ApiResponse<null>>(
    MEDICINE_COMPANY_API_ENDPOINTS.DELETE(medicineCompanyId)
  );
};
