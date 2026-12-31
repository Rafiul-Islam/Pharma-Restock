import { Metadata } from "next";
import { Suspense } from "react";
import AddRepresentativeResolver from "@/app/(user)/shops/[shopId]/representatives/add/AddRepresentativeResolver";

export const metadata: Metadata = {
  title: "Company Representatives - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string }>;
}

const AddRepresentativePage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AddRepresentativeResolver params={params} />
    </Suspense>
  );
};

export default AddRepresentativePage;
