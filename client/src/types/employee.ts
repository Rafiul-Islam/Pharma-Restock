export interface EmployeeRole {
  id: number;
  name: string;
  label: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  isVerified: boolean;
  roles: EmployeeRole[];
}
