import { Metadata } from "next";
import { Suspense } from "react";
import AddOrderResolver from "@/app/(user)/shops/[shopId]/orders/add/AddOrderResolver";

export const metadata: Metadata = {
  title: "Add Order - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string }>;
}

const AddOrderPage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AddOrderResolver params={params} />
    </Suspense>
  );
};

export default AddOrderPage;
