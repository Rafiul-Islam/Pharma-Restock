"use client";

import { useSession } from "next-auth/react";
import { ShieldCheck, Store, Users, Pill } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const OVERVIEW_CARDS = [
  {
    title: "Shops",
    description: "Platform-wide shop oversight",
    icon: Store,
  },
  {
    title: "Users",
    description: "Manage platform users and employees",
    icon: Users,
  },
  {
    title: "Medicine Companies",
    description: "Manage medicine companies and catalog",
    icon: Pill,
  },
];

export default function AdminDashboardClient() {
  const { data: session } = useSession();
  const roleLabel = session?.user?.roles?.[0]?.label ?? "Admin";

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center gap-3 space-y-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <ShieldCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Admin Dashboard</CardTitle>
            <p className="text-sm text-muted-foreground">
              Signed in as {session?.user?.name || "Administrator"} &middot; {roleLabel}
            </p>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {OVERVIEW_CARDS.map(({ title, description, icon: Icon }) => (
          <Card key={title}>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {description}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
