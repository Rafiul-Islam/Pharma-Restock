"use client";

import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { ADMIN_DASHBOARD_QUERY_KEY, fetchAdminDashboard } from "@/lib/adminApi";
import DashboardHeader from "@/app/(user)/dashboard/components/DashboardHeader";
import OverviewCards from "@/app/(user)/dashboard/components/OverviewCards";
import QuickStats from "@/app/(user)/dashboard/components/QuickStats";
import RecentActivity from "@/app/(user)/dashboard/components/RecentActivity";
import RoleBreakdownCard from "@/app/(user)/dashboard/components/RoleBreakdownCard";

export default function AdminDashboardClient() {
  const { data: session } = useSession();
  const roleLabel = session?.user?.roles?.[0]?.label ?? "Admin";

  const { data: dashboard, isLoading } = useQuery({
    queryKey: ADMIN_DASHBOARD_QUERY_KEY,
    queryFn: fetchAdminDashboard,
  });

  return (
    <div className="space-y-6">
      <DashboardHeader name={session?.user?.name ?? ""} roleLabel={roleLabel} />
      <OverviewCards dashboard={dashboard} isLoading={isLoading} />
      <QuickStats dashboard={dashboard} isLoading={isLoading} />
      <RecentActivity dashboard={dashboard} isLoading={isLoading} />
      <RoleBreakdownCard usersByRole={dashboard?.usersByRole} />
    </div>
  );
}
