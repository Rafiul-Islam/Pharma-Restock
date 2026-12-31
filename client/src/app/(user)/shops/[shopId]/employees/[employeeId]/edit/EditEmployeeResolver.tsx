import { notFound } from "next/navigation";
import EditEmployeeForm from "@/app/(user)/shops/[shopId]/employees/[employeeId]/edit/EditEmployeeForm";

interface Props {
  params: Promise<{ shopId: string; employeeId: string }>;
}

const EditEmployeeResolver = async ({ params }: Props) => {
  const { shopId, employeeId } = await params;
  const parsedShopId = Number(shopId);
  const parsedEmployeeId = Number(employeeId);

  if (!Number.isInteger(parsedShopId) || !Number.isInteger(parsedEmployeeId)) {
    notFound();
  }

  return <EditEmployeeForm shopId={parsedShopId} employeeId={parsedEmployeeId} />;
};

export default EditEmployeeResolver;
