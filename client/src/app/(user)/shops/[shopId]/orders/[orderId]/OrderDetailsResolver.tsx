import { notFound } from "next/navigation";
import OrderDetailsClient from "@/app/(user)/shops/[shopId]/orders/[orderId]/OrderDetailsClient";

interface Props {
  params: Promise<{ shopId: string; orderId: string }>;
}

const OrderDetailsResolver = async ({ params }: Props) => {
  const { shopId, orderId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId) || !orderId) {
    notFound();
  }

  return <OrderDetailsClient shopId={parsedShopId} orderId={orderId} />;
};

export default OrderDetailsResolver;
