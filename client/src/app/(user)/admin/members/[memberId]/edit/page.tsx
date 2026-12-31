import { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { isSystemAdmin } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import EditMemberResolver from "@/app/(user)/admin/members/[memberId]/edit/EditMemberResolver";

export const metadata: Metadata = {
  title: "Edit Member - Pharma Restock",
};

export const instant = false;

interface Props {
  params: Promise<{ memberId: string }>;
}

const EditMemberPage = async ({ params }: Props) => {
  const session = await getServerSession(authOptions);

  if (!isSystemAdmin(session?.user?.roles)) {
    redirect(USER_ROUTES.DASHBOARD);
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <EditMemberResolver params={params} />
    </Suspense>
  );
};

export default EditMemberPage;
