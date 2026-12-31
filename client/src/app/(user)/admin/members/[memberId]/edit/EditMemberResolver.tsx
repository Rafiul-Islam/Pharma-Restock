import { notFound } from "next/navigation";
import EditMemberForm from "@/app/(user)/admin/members/[memberId]/edit/EditMemberForm";

interface Props {
  params: Promise<{ memberId: string }>;
}

const EditMemberResolver = async ({ params }: Props) => {
  const { memberId } = await params;
  const parsedMemberId = Number(memberId);

  if (!Number.isInteger(parsedMemberId)) {
    notFound();
  }

  return <EditMemberForm memberId={parsedMemberId} />;
};

export default EditMemberResolver;
