"use client";

import { useMemo, useState } from "react";
import { Check, Search, ShieldCheck, ShieldX, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { fetchOnlyUsers, toggleUserVerification, USERS_ONLY_QUERY_KEY } from "@/lib/userApi";
import { USER_MESSAGES } from "@/constants/user";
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

const AdminUsersClient = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const { data: users, isLoading, isError } = useQuery({
    queryKey: USERS_ONLY_QUERY_KEY,
    queryFn: fetchOnlyUsers,
  });

  const { mutateAsync: toggleVerification } = useMutation({
    mutationFn: toggleUserVerification,
  });

  const handleToggleVerification = async (user: Member) => {
    const messages = user.isVerified ? USER_MESSAGES.REVOKE_VERIFY : USER_MESSAGES.VERIFY;

    const result = await Swal.fire({
      title: messages.CONFIRM_TITLE,
      text: `${messages.CONFIRM_TEXT} (${user.name})`,
      icon: user.isVerified ? "warning" : "question",
      showCancelButton: true,
      confirmButtonText: user.isVerified ? "Yes, revoke" : "Yes, verify",
      cancelButtonText: "Cancel",
      confirmButtonColor: user.isVerified ? "#dc2626" : undefined,
    });

    if (!result.isConfirmed) return;

    try {
      const success = await toggleVerification(user.id);

      if (success) {
        queryClient.setQueryData<Member[]>(USERS_ONLY_QUERY_KEY, (current) =>
          current?.map((u) => (u.id === user.id ? { ...u, isVerified: !u.isVerified } : u))
        );
        toast.success(messages.SUCCESS);
      } else {
        toast.error(messages.FAILURE);
      }
    } catch (error: unknown) {
      let message = messages.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  const filteredUsers = useMemo(() => {
    if (!users) return users;

    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) return users;

    return users.filter((user) =>
      [user.name, user.email].some((field) => field?.toLowerCase().includes(normalizedSearch))
    );
  }, [users, search]);

  return (
    <PageCard
      title="Shop Owners"
      description="All shop owners registered on the platform."
      action={
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="pl-9"
          />
        </div>
      }
    >
      {isLoading && <p>Loading users...</p>}

      {isError && <SectionErrorMessage message="Failed to load users. Please try again later." />}

      {!isLoading && !isError && filteredUsers?.length === 0 && (
        <p className="text-sm text-muted-foreground">No users found.</p>
      )}

      {!isLoading && !isError && filteredUsers && filteredUsers.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {user.roles.map((role) => (
                      <Badge key={role.id} variant="secondary">
                        {role.label}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  {user.isVerified ? (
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
                <TableCell className="text-right">
                  {user.isVerified ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleToggleVerification(user)}
                    >
                      <ShieldX className="h-4 w-4" />
                      Revoke
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => handleToggleVerification(user)}>
                      <ShieldCheck className="h-4 w-4" />
                      Verify
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </PageCard>
  );
};

export default AdminUsersClient;
