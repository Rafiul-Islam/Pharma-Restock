import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import AddMemberForm from "@/app/(user)/admin/members/add/AddMemberForm";

export const metadata: Metadata = {
  title: "Add Member - Pharma Restock",
};

export const instant = false;

const AddMemberPage = async () => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return <AddMemberForm />;
};

export default AddMemberPage;
