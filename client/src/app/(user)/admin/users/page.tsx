import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AdminUsersClient from "@/app/(user)/admin/users/AdminUsersClient";

export const metadata: Metadata = {
  title: "Shop Owners - Pharma Restock",
};

export const instant = false;

const AdminUsersPage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AdminUsersClient />;
};

export default AdminUsersPage;
