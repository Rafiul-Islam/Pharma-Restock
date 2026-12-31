import { notFound } from "next/navigation";
import ShopDetailsClient from "@/app/(user)/shops/[shopId]/ShopDetailsClient";

interface Props {
  params: Promise<{ shopId: string }>;
}

const ShopDetailsResolver = async ({ params }: Props) => {
  const { shopId } = await params;
  const parsedShopId = Number(shopId);

  if (!Number.isInteger(parsedShopId)) {
    notFound();
  }

  return <ShopDetailsClient shopId={parsedShopId} />;
};

export default ShopDetailsResolver;
