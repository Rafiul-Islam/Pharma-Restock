export interface Medicine {
  id: number;
  name: string;
  power: number;
  companyId: number;
  company: string;
}

export interface MedicineRequest {
  name: string;
  power: number;
  companyId: number;
}
