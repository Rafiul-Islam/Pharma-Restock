"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Pencil, Search, UserPlus, UserX, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { deleteMember, fetchMembers, MEMBERS_QUERY_KEY } from "@/lib/memberApi";
import { MEMBER_MESSAGES, MEMBER_ROUTES } from "@/constants/member";
import { isSuperAdmin, isSystemAdmin, SYSTEM_ADMIN_ROLES } from "@/lib/roles";
import { Member } from "@/types/member";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const AdminMembersClient = () => {
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const [search, setSearch] = useState("");
  const canManageMembers = isSystemAdmin(session?.user?.roles);
  const currentUserIsSuperAdmin = isSuperAdmin(session?.user?.roles);
  const currentUserId = session?.user?.id;

  const canManageMember = (member: Member) =>
    member.id !== currentUserId &&
    (currentUserIsSuperAdmin || !member.roles.some((role) => role.name === "SUPER_ADMIN"));

  const { data: members, isLoading, isError } = useQuery({
    queryKey: MEMBERS_QUERY_KEY,
    queryFn: fetchMembers,
  });

  const admins = useMemo(() => {
    if (!members) return members;

    const normalizedSearch = search.trim().toLowerCase();

    return members
      .filter((member) => member.roles.some((role) => SYSTEM_ADMIN_ROLES.includes(role.name)))
      .filter((member) => {
        if (!normalizedSearch) return true;
        return [member.name, member.email].some((field) =>
          field?.toLowerCase().includes(normalizedSearch)
        );
      });
  }, [members, search]);

  const { mutateAsync: remove } = useMutation({
    mutationFn: (memberId: number) => deleteMember(memberId),
  });

  const handleRemoveMember = async (member: Member) => {
    const result = await Swal.fire({
      title: MEMBER_MESSAGES.REMOVE.CONFIRM_TITLE,
      text: `${MEMBER_MESSAGES.REMOVE.CONFIRM_TEXT} (${member.name})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await remove(member.id);
      await queryClient.invalidateQueries({ queryKey: MEMBERS_QUERY_KEY });
      toast.success(MEMBER_MESSAGES.REMOVE.SUCCESS);
    } catch (error: unknown) {
      let message = MEMBER_MESSAGES.REMOVE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  return (
    <PageCard
      title="Members"
      description="All platform members with Admin or Super Admin access."
      action={
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="pl-9"
            />
          </div>
          {canManageMembers && (
            <Button asChild>
              <Link href={MEMBER_ROUTES.ADD}>
                <UserPlus className="h-4 w-4" />
                Add Member
              </Link>
            </Button>
          )}
        </div>
      }
    >
      {isLoading && <p>Loading members...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load members. Please try again later." />
      )}

      {!isLoading && !isError && admins?.length === 0 && (
        <p className="text-sm text-muted-foreground">No admin or super admin members found.</p>
      )}

      {!isLoading && !isError && admins && admins.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              {canManageMembers && <TableHead className="text-right">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {member.roles.map((role) => (
                      <Badge key={role.id} variant="secondary">
                        {role.label}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  {member.isVerified ? (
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
                {canManageMembers && (
                  <TableCell className="text-right">
                    {canManageMember(member) && (
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={MEMBER_ROUTES.EDIT(member.id)}>
                            <Pencil className="h-4 w-4" />
                            Edit
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => handleRemoveMember(member)}
                        >
                          <UserX className="h-4 w-4" />
                          Remove
                        </Button>
                      </div>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </PageCard>
  );
};

export default AdminMembersClient;
