import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AdminMembersClient from "@/app/(user)/admin/members/AdminMembersClient";

export const metadata: Metadata = {
  title: "Members - Pharma Restock",
};

export const instant = false;

const AdminMembersPage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AdminMembersClient />;
};

export default AdminMembersPage;
