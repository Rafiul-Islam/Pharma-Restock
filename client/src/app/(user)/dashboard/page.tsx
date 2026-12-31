import { Metadata } from "next";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import DashboardClient from "@/app/(user)/dashboard/DashboardClient";
import AdminDashboardClient from "@/app/(user)/dashboard/AdminDashboardClient";
import { isSystemAdmin } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Dashboard - Pharma Restock",
};

export const instant = false;

const DashboardPage = async () => {
  const session = await getServerSession(authOptions);

  if (isSystemAdmin(session?.user?.roles)) {
    return <AdminDashboardClient />;
  }

  return <DashboardClient />;
};

export default DashboardPage;
