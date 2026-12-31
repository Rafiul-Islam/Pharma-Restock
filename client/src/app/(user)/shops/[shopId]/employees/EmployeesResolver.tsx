import { notFound } from "next/navigation";
import EmployeesClient from "@/app/(user)/shops/[shopId]/employees/EmployeesClient";

interface Props {
  params: Promise<{ shopId: string }>;
}

const EmployeesResolver = async ({ params }: Props) => {
  const { shopId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId)) {
    notFound();
  }

  return <EmployeesClient shopId={parsedShopId} />;
};

export default EmployeesResolver;
