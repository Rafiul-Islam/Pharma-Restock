import { notFound } from "next/navigation";
import AddEmployeeForm from "@/app/(user)/shops/[shopId]/employees/add/AddEmployeeForm";

interface Props {
  params: Promise<{ shopId: string }>;
}

const AddEmployeeResolver = async ({ params }: Props) => {
  const { shopId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId)) {
    notFound();
  }

  return <AddEmployeeForm shopId={parsedShopId} />;
};

export default AddEmployeeResolver;
