import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AdminMedicineCompaniesClient from "@/app/(user)/admin/medicine-companies/AdminMedicineCompaniesClient";

export const metadata: Metadata = {
  title: "Medicine Companies - Pharma Restock",
};

export const instant = false;

const AdminMedicineCompaniesPage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AdminMedicineCompaniesClient />;
};

export default AdminMedicineCompaniesPage;
