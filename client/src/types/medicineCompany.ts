export interface MedicineCompany {
  id: number;
  name: string;
  email: string;
  website: string;
  phoneNumber: string;
  officeAddress: string;
}

export interface MedicineCompanyRequest {
  name: string;
  email: string;
  website: string;
  phoneNumber: string;
  officeAddress: string;
}
