"use client";

import { z } from "zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { employeeAddSchema } from "@/app/validationSchema";
import { EMPLOYEE_MESSAGES, EMPLOYEE_ROLE_OPTIONS, EMPLOYEE_ROUTES } from "@/constants/employee";
import { addEmployee, employeesQueryKey } from "@/lib/employeeApi";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import PasswordInputField from "@/components/PasswordInputField";
import { DropdownField } from "@/components/DropdownField";
import PageCard from "@/components/PageCard";

interface Props {
  shopId: number;
}

type FormData = z.infer<typeof employeeAddSchema>;

const AddEmployeeForm = ({ shopId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(employeeAddSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "",
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) => addEmployee(shopId, data),
  });

  const handleAddEmployee = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({
        queryKey: employeesQueryKey(shopId),
        refetchType: "all",
      });
      await Swal.fire({
        title: EMPLOYEE_MESSAGES.ADD.SUCCESS,
        text: "A verification email has been sent to them. They must verify it before logging in.",
        icon: "success",
        confirmButtonText: "OK",
      });
      reset();
    } catch (error: unknown) {
      let message = EMPLOYEE_MESSAGES.ADD.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageCard
      title="Add Employee"
      description="Add a new employee to this shop"
      action={
        <Button variant="outline" asChild>
          <Link href={EMPLOYEE_ROUTES.LIST(shopId)}>
            <ArrowLeft className="h-4 w-4" />
            Back to Employees
          </Link>
        </Button>
      }
    >
      <form onSubmit={handleSubmit(handleAddEmployee)}>
        <InputField
          title="Name"
          required
          inputProps={{
            ...register("name"),
            type: "text",
            placeholder: "Enter employee name",
          }}
          error={errors.name}
        />

        <InputField
          title="Email"
          required
          inputProps={{
            ...register("email"),
            type: "email",
            placeholder: "Enter employee email",
          }}
          error={errors.email}
        />

        <PasswordInputField
          title="Password"
          required
          inputProps={{
            ...register("password"),
            placeholder: "Enter a password",
          }}
          error={errors.password}
        />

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
            {isProcessing ? "Adding..." : "Add Employee"}
          </Button>
        </div>
      </form>
    </PageCard>
  );
};

export default AddEmployeeForm;
