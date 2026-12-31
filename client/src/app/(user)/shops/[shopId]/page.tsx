import { Metadata } from "next";
import { Suspense } from "react";
import ShopDetailsResolver from "@/app/(user)/shops/[shopId]/ShopDetailsResolver";

export const metadata: Metadata = {
  title: "Shop Details - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string }>;
}

const ShopDetailsPage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading shop details...</p>}>
      <ShopDetailsResolver params={params} />
    </Suspense>
  );
};

export default ShopDetailsPage;
