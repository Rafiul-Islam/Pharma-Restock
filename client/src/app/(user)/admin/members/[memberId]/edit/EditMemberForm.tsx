"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { memberEditSchema } from "@/app/validationSchema";
import { MEMBER_MESSAGES, MEMBER_ROLE_OPTIONS, MEMBER_ROUTES } from "@/constants/member";
import { fetchMembers, MEMBERS_QUERY_KEY, updateMemberRoles } from "@/lib/memberApi";
import { isSuperAdmin } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import { DropdownField } from "@/components/DropdownField";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";

interface Props {
  memberId: number;
}

type FormData = z.infer<typeof memberEditSchema>;

const EditMemberForm = ({ memberId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const [isProcessing, setProcessing] = useState(false);
  const currentUserIsSuperAdmin = isSuperAdmin(session?.user?.roles);

  const { data: member, isLoading, isError } = useQuery({
    queryKey: MEMBERS_QUERY_KEY,
    queryFn: fetchMembers,
    select: (members) => members.find((item) => item.id === memberId),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(memberEditSchema),
    defaultValues: {
      role: "",
    },
  });

  useEffect(() => {
    if (member) {
      reset({ role: member.roles[0]?.name ?? "" });
    }
  }, [member, reset]);

  const { mutateAsync: updateRoles } = useMutation({
    mutationFn: (role: string) => updateMemberRoles(memberId, { roles: [role] }),
  });

  const handleUpdateMember = async (data: FormData) => {
    try {
      setProcessing(true);
      await updateRoles(data.role);
      await queryClient.invalidateQueries({ queryKey: MEMBERS_QUERY_KEY });
      toast.success(MEMBER_MESSAGES.UPDATE.SUCCESS);
      router.push(MEMBER_ROUTES.LIST);
    } catch (error: unknown) {
      let message = MEMBER_MESSAGES.UPDATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  const canEditMember =
    currentUserIsSuperAdmin || !member?.roles.some((role) => role.name === "SUPER_ADMIN");

  const roleOptions = currentUserIsSuperAdmin
    ? MEMBER_ROLE_OPTIONS
    : MEMBER_ROLE_OPTIONS.filter((option) => option.value !== "SUPER_ADMIN");

  return (
    <PageCard title="Edit Member" description="Update the member's role">
      {isLoading && <p>Loading member...</p>}
      {isError && <SectionErrorMessage message="Failed to load member. Please try again later." />}
      {!isLoading && !isError && !member && <SectionErrorMessage message="Member not found." />}
      {!isLoading && !isError && member && !canEditMember && (
        <SectionErrorMessage message="Only a super admin can update another super admin's role." />
      )}

      {!isLoading && !isError && member && canEditMember && (
        <form onSubmit={handleSubmit(handleUpdateMember)}>
          <div className="form-control mb-3">
            <label className="label py-1">
              <span className="label-text">Name</span>
            </label>
            <p className="rounded-xl border border-natural-300 bg-muted px-4 py-3 text-sm font-medium">
              {member.name}
            </p>
          </div>

          <div className="form-control mb-3">
            <label className="label py-1">
              <span className="label-text">Email</span>
            </label>
            <p className="rounded-xl border border-natural-300 bg-muted px-4 py-3 text-sm font-medium">
              {member.email}
            </p>
          </div>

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
              {isProcessing ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      )}
    </PageCard>
  );
};

export default EditMemberForm;
