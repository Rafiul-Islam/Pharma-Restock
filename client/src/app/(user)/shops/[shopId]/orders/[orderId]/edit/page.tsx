import { Metadata } from "next";
import { notFound } from "next/navigation";
import OrderEditForm from "@/app/(user)/shops/[shopId]/orders/[orderId]/edit/OrderEditForm";

export const metadata: Metadata = {
  title: "Edit Order - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string; orderId: string }>;
}

const OrderEditPage = async ({ params }: Props) => {
  const { shopId, orderId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId) || !orderId) {
    notFound();
  }

  return <OrderEditForm shopId={parsedShopId} orderId={orderId} />;
};

export default OrderEditPage;
