import { Metadata } from "next";
import { Suspense } from "react";
import OrderDetailsResolver from "@/app/(user)/shops/[shopId]/orders/[orderId]/OrderDetailsResolver";

export const metadata: Metadata = {
  title: "Order Details - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string; orderId: string }>;
}

const OrderDetailsPage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading order details...</p>}>
      <OrderDetailsResolver params={params} />
    </Suspense>
  );
};

export default OrderDetailsPage;
