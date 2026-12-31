import { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import EditMedicineResolver from "@/app/(user)/admin/medicines/[medicineId]/edit/EditMedicineResolver";

export const metadata: Metadata = {
  title: "Edit Medicine - Pharma Restock",
};

export const instant = false;

interface Props {
  params: Promise<{ medicineId: string }>;
}

const EditMedicinePage = async ({ params }: Props) => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <EditMedicineResolver params={params} />
    </Suspense>
  );
};

export default EditMedicinePage;
