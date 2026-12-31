import { notFound } from "next/navigation";
import AddOrderForm from "@/app/(user)/shops/[shopId]/orders/add/AddOrderForm";

interface Props {
  params: Promise<{ shopId: string }>;
}

const AddOrderResolver = async ({ params }: Props) => {
  const { shopId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId)) {
    notFound();
  }

  return <AddOrderForm shopId={parsedShopId} />;
};

export default AddOrderResolver;
