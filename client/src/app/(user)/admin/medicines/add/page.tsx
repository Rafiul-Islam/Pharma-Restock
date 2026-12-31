import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AddMedicineForm from "@/app/(user)/admin/medicines/add/AddMedicineForm";

export const metadata: Metadata = {
  title: "Add Medicine - Pharma Restock",
};

export const instant = false;

const AddMedicinePage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AddMedicineForm />;
};

export default AddMedicinePage;
