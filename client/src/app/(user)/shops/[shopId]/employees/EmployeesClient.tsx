"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, ShieldCheck, UserPlus, UserX, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { EMPLOYEE_MESSAGES, EMPLOYEE_ROUTES } from "@/constants/employee";
import { employeesQueryKey, fetchEmployees, removeEmployee } from "@/lib/employeeApi";
import { USER_ROUTES } from "@/constants/user";
import { Employee } from "@/types/employee";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  shopId: number;
}

const EmployeesClient = ({ shopId }: Props) => {
  const queryClient = useQueryClient();
  const [permissionsEmployee, setPermissionsEmployee] = useState<Employee | null>(null);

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
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href={EMPLOYEE_ROUTES.ADD(shopId)}>
              <UserPlus className="h-4 w-4" />
              Add Employee
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={USER_ROUTES.SHOP_DETAILS(shopId)}>
              <ArrowLeft className="h-4 w-4" />
              Back to Shop
            </Link>
          </Button>
        </div>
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
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Permissions</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
                  <p className="font-medium">{employee.name}</p>
                  <p className="text-sm text-muted-foreground">{employee.email}</p>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {employee.roles.map((role) => (
                      <Badge key={role.id} variant="secondary">
                        {role.label}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  {employee.isVerified ? (
                    <Badge className="gap-1 bg-green-100 text-green-700 hover:bg-green-100">
                      <Check className="h-3 w-3" />
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="gap-1 text-amber-700">
                      <X className="h-3 w-3" />
                      Unverified
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPermissionsEmployee(employee)}
                  >
                    <ShieldCheck className="h-4 w-4" />
                    View ({employee.permissions.length})
                  </Button>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleRemoveEmployee(employee)}
                    >
                      <UserX className="h-4 w-4" />
                      Remove
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog
        open={!!permissionsEmployee}
        onOpenChange={(open) => !open && setPermissionsEmployee(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="text-center">Permissions</DialogTitle>
            <DialogDescription className="text-center">
              {permissionsEmployee?.name}
            </DialogDescription>
          </DialogHeader>

          {permissionsEmployee?.roles && permissionsEmployee.roles.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5 border-b pb-4">
              {permissionsEmployee.roles.map((role) => (
                <Badge key={role.id} variant="secondary">
                  {role.label}
                </Badge>
              ))}
            </div>
          )}

          {permissionsEmployee?.permissions.length === 0 ? (
            <p className="py-2 text-center text-sm text-muted-foreground">
              No permissions assigned.
            </p>
          ) : (
            <ul className="max-h-72 space-y-1 overflow-y-auto pr-1">
              {permissionsEmployee?.permissions.map((permission) => (
                <li
                  key={permission.id}
                  className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm hover:bg-accent"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100">
                    <Check className="h-3.5 w-3.5 text-green-600" />
                  </span>
                  {permission.label}
                </li>
              ))}
            </ul>
          )}
        </DialogContent>
      </Dialog>
    </PageCard>
  );
};

export default EmployeesClient;
