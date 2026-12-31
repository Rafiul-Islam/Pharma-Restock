export interface EmployeeRole {
  id: number;
  name: string;
  label: string;
}

export interface EmployeePermission {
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
  permissions?: EmployeePermission[];
}

export interface EmployeeAddRequest {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface EmployeeUpdateRolesRequest {
  roles: string[];
}
