"use client";

import { useSession } from "next-auth/react";
import { BadgeCheck, CircleUserRound, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { USER_ROUTES } from "@/constants/user";

const ProfileClient = () => {
  const { data: session, status } = useSession();
  const user = session?.user;

  if (status === "loading") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-56" />
          </div>
        </div>
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <Avatar className="h-20 w-20 ring-4 ring-primary/10">
          <AvatarFallback className="bg-primary/10">
            <CircleUserRound className="h-12 w-12 text-primary" strokeWidth={1.5} />
          </AvatarFallback>
        </Avatar>

        <div className="space-y-1">
          <h2 className="text-xl font-semibold">{user?.name || "—"}</h2>
          <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground sm:justify-start">
            <Mail className="h-4 w-4" />
            {user?.email || "—"}
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1 sm:justify-start">
            {user?.isVerified ? (
              <Badge className="gap-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified
              </Badge>
            ) : (
              <Badge variant="secondary">Not Verified</Badge>
            )}
            {user?.roles?.map((role) => (
              <Badge key={role.id} variant="outline" className="gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                {role.label}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">Full Name</p>
            <p className="text-sm font-medium">{user?.name || "—"}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">Email Address</p>
            <p className="text-sm font-medium">{user?.email || "—"}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">Account Status</p>
            <p className="text-sm font-medium">{user?.isVerified ? "Verified" : "Not Verified"}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">Roles</p>
            <p className="text-sm font-medium">
              {user?.roles?.length ? user.roles.map((role) => role.label).join(", ") : "—"}
            </p>
          </div>
        </CardContent>
      </Card>

      {!!user?.permissions?.length && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Permissions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {user.permissions.map((permission) => (
              <Badge key={permission.id} variant="secondary">
                {permission.label}
              </Badge>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button asChild variant="outline" className="gap-2">
          <Link href={USER_ROUTES.CHANGE_PASSWORD}>
            <KeyRound className="h-4 w-4" />
            Change Password
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ProfileClient;
