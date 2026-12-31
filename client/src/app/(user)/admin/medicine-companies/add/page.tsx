import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AddMedicineCompanyForm from "@/app/(user)/admin/medicine-companies/add/AddMedicineCompanyForm";

export const metadata: Metadata = {
  title: "Add Medicine Company - Pharma Restock",
};

export const instant = false;

const AddMedicineCompanyPage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AddMedicineCompanyForm />;
};

export default AddMedicineCompanyPage;
