"use client";

import { z } from "zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { memberAddSchema } from "@/app/validationSchema";
import { MEMBER_MESSAGES, MEMBER_ROLE_OPTIONS, MEMBER_ROUTES } from "@/constants/member";
import { addMember, MEMBERS_QUERY_KEY } from "@/lib/memberApi";
import { isSuperAdmin } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import PasswordInputField from "@/components/PasswordInputField";
import { DropdownField } from "@/components/DropdownField";
import PageCard from "@/components/PageCard";

type FormData = z.infer<typeof memberAddSchema>;

const AddMemberForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const [isProcessing, setProcessing] = useState(false);

  const roleOptions = isSuperAdmin(session?.user?.roles)
    ? MEMBER_ROLE_OPTIONS
    : MEMBER_ROLE_OPTIONS.filter((option) => option.value !== "SUPER_ADMIN");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(memberAddSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "",
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) => addMember(data),
  });

  const handleAddMember = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({ queryKey: MEMBERS_QUERY_KEY, refetchType: "all" });
      await Swal.fire({
        title: MEMBER_MESSAGES.ADD.SUCCESS,
        text: "A verification email has been sent to them. They must verify it before logging in.",
        icon: "success",
        confirmButtonText: "OK",
      });
      reset();
      router.push(MEMBER_ROUTES.LIST);
    } catch (error: unknown) {
      let message = MEMBER_MESSAGES.ADD.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageCard title="Add Member" description="Add a new admin or super admin member">
      <form onSubmit={handleSubmit(handleAddMember)}>
        <InputField
          title="Name"
          required
          inputProps={{
            ...register("name"),
            type: "text",
            placeholder: "Enter member name",
          }}
          error={errors.name}
        />

        <InputField
          title="Email"
          required
          inputProps={{
            ...register("email"),
            type: "email",
            placeholder: "Enter member email",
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
              options={roleOptions}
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
            onClick={() => router.push(MEMBER_ROUTES.LIST)}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isProcessing}>
            {isProcessing ? "Adding..." : "Add Member"}
          </Button>
        </div>
      </form>
    </PageCard>
  );
};

export default AddMemberForm;
