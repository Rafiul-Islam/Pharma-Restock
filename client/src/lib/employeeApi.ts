import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Employee, EmployeeAddRequest, EmployeeUpdateRolesRequest } from "@/types/employee";
import { EMPLOYEE_API_ENDPOINTS } from "@/constants/employee";

export const employeesQueryKey = (shopId: number) => ["shops", shopId, "employees"];

export const fetchEmployees = async (shopId: number): Promise<Employee[]> => {
  const { data } = await httpClient.get<ApiResponse<Employee[]>>(
    EMPLOYEE_API_ENDPOINTS.LIST(shopId)
  );
  return data.payload;
};

export const addEmployee = async (
  shopId: number,
  request: EmployeeAddRequest
): Promise<void> => {
  await httpClient.post<ApiResponse<null>>(EMPLOYEE_API_ENDPOINTS.ADD(shopId), request);
};

export const removeEmployee = async (shopId: number, employeeId: number): Promise<void> => {
  await httpClient.delete<ApiResponse<null>>(
    EMPLOYEE_API_ENDPOINTS.REMOVE(shopId, employeeId)
  );
};

export const updateEmployeeRoles = async (
  employeeId: number,
  request: EmployeeUpdateRolesRequest
): Promise<void> => {
  await httpClient.put<ApiResponse<null>>(
    EMPLOYEE_API_ENDPOINTS.UPDATE_ROLES(employeeId),
    request
  );
};
