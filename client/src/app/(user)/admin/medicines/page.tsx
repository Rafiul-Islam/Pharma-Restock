import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AdminMedicinesClient from "@/app/(user)/admin/medicines/AdminMedicinesClient";

export const metadata: Metadata = {
  title: "Medicines - Pharma Restock",
};

export const instant = false;

const AdminMedicinesPage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AdminMedicinesClient />;
};

export default AdminMedicinesPage;
