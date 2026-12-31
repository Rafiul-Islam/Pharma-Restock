"use client";

import Link from "next/link";
import { ArrowLeft, UserRound, UserX } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { EMPLOYEE_MESSAGES } from "@/constants/employee";
import { employeesQueryKey, fetchEmployees, removeEmployee } from "@/lib/employeeApi";
import { USER_ROUTES } from "@/constants/user";
import { Employee } from "@/types/employee";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Props {
  shopId: number;
}

const EmployeesClient = ({ shopId }: Props) => {
  const queryClient = useQueryClient();

  const { data: employees, isLoading, isError } = useQuery({
    queryKey: employeesQueryKey(shopId),
    queryFn: () => fetchEmployees(shopId),
  });

  const { mutateAsync: remove } = useMutation({
    mutationFn: (employeeId: number) => removeEmployee(shopId, employeeId),
  });

  const handleRemoveEmployee = async (employee: Employee) => {
    const result = await Swal.fire({
      title: EMPLOYEE_MESSAGES.REMOVE.CONFIRM_TITLE,
      text: `${EMPLOYEE_MESSAGES.REMOVE.CONFIRM_TEXT} (${employee.name})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await remove(employee.id);
      await queryClient.invalidateQueries({ queryKey: employeesQueryKey(shopId) });
      toast.success(EMPLOYEE_MESSAGES.REMOVE.SUCCESS);
    } catch (error: unknown) {
      let message = EMPLOYEE_MESSAGES.REMOVE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  return (
    <PageCard
      title="Shop Employees"
      action={
        <Button variant="outline" asChild>
          <Link href={USER_ROUTES.SHOP_DETAILS(shopId)}>
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </Button>
      }
    >
      {isLoading && <p>Loading employees...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load employees. Please try again later." />
      )}

      {!isLoading && !isError && employees?.length === 0 && (
        <p className="text-sm text-muted-foreground">No employees found for this shop.</p>
      )}

      {!isLoading && !isError && employees && employees.length > 0 && (
        <div className="space-y-3">
          {employees.map((employee) => (
            <div
              key={employee.id}
              className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <UserRound className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium">{employee.name}</p>
                  <p className="truncate text-sm text-muted-foreground">{employee.email}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {employee.roles.map((role) => (
                      <Badge key={role.id} variant="secondary">
                        {role.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => handleRemoveEmployee(employee)}
              >
                <UserX className="h-4 w-4" />
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}
    </PageCard>
  );
};

export default EmployeesClient;
