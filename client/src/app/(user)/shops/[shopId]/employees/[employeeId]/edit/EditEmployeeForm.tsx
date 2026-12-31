"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { employeeEditSchema } from "@/app/validationSchema";
import { EMPLOYEE_MESSAGES, EMPLOYEE_ROLE_OPTIONS, EMPLOYEE_ROUTES } from "@/constants/employee";
import { employeesQueryKey, fetchEmployees, updateEmployeeRoles } from "@/lib/employeeApi";
import { Button } from "@/components/ui/button";
import { DropdownField } from "@/components/DropdownField";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";

interface Props {
  shopId: number;
  employeeId: number;
}

type FormData = z.infer<typeof employeeEditSchema>;

const EditEmployeeForm = ({ shopId, employeeId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const { data: employee, isLoading, isError } = useQuery({
    queryKey: employeesQueryKey(shopId),
    queryFn: () => fetchEmployees(shopId),
    select: (employees) => employees.find((item) => item.id === employeeId),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(employeeEditSchema),
    defaultValues: {
      role: "",
    },
  });

  useEffect(() => {
    if (employee) {
      reset({ role: employee.roles[0]?.name ?? "" });
    }
  }, [employee, reset]);

  const { mutateAsync: updateRoles } = useMutation({
    mutationFn: (role: string) => updateEmployeeRoles(employeeId, { roles: [role] }),
  });

  const handleUpdateEmployee = async (data: FormData) => {
    try {
      setProcessing(true);
      await updateRoles(data.role);
      await queryClient.invalidateQueries({ queryKey: employeesQueryKey(shopId) });
      toast.success(EMPLOYEE_MESSAGES.UPDATE.SUCCESS);
      router.push(EMPLOYEE_ROUTES.LIST(shopId));
    } catch (error: unknown) {
      let message = EMPLOYEE_MESSAGES.UPDATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageCard title="Edit Employee" description="Update the employee's role">
      {isLoading && <p>Loading employee...</p>}
      {isError && <SectionErrorMessage message="Failed to load employee. Please try again later." />}
      {!isLoading && !isError && !employee && <SectionErrorMessage message="Employee not found." />}

      {!isLoading && !isError && employee && (
        <form onSubmit={handleSubmit(handleUpdateEmployee)}>
          <div className="form-control mb-3">
            <label className="label py-1">
              <span className="label-text">Name</span>
            </label>
            <p className="rounded-xl border border-natural-300 bg-muted px-4 py-3 text-sm font-medium">
              {employee.name}
            </p>
          </div>

          <div className="form-control mb-3">
            <label className="label py-1">
              <span className="label-text">Email</span>
            </label>
            <p className="rounded-xl border border-natural-300 bg-muted px-4 py-3 text-sm font-medium">
              {employee.email}
            </p>
          </div>

          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <DropdownField
                label="Role"
                required
                options={EMPLOYEE_ROLE_OPTIONS}
                value={field.value}
                onBlur={field.onBlur}
                onChange={field.onChange}
                placeholder="Select role"
                error={errors.role}
              />
            )}
          />

          <div className="flex justify-end gap-2 mt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(EMPLOYEE_ROUTES.LIST(shopId))}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isProcessing}>
              {isProcessing ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      )}
    </PageCard>
  );
};

export default EditEmployeeForm;
