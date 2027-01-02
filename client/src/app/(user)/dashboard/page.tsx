import { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import DashboardClient from "@/app/(user)/dashboard/DashboardClient";
import AdminDashboardClient from "@/app/(user)/dashboard/AdminDashboardClient";
import { isSystemAdmin } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Dashboard - Pharma Restock",
};

export const instant = false;

const DashboardContent = async () => {
  await connection();
  const session = await getServerSession(authOptions);

  if (isSystemAdmin(session?.user?.roles)) {
    return <AdminDashboardClient />;
  }

  return <DashboardClient />;
};

const DashboardPage = () => {
  return (
    <Suspense fallback={null}>
      <DashboardContent />
    </Suspense>
  );
};

export default DashboardPage;
