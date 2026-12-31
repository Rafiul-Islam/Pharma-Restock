import { MedicineCompany } from "@/types/medicineCompany";

export interface Representative {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: MedicineCompany;
  lastUpdatedBy: string;
}

export interface RepresentativeAddRequest {
  name: string;
  email: string;
  phone: string;
}
