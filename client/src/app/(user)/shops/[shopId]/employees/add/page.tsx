import { Metadata } from "next";
import { Suspense } from "react";
import AddEmployeeResolver from "@/app/(user)/shops/[shopId]/employees/add/AddEmployeeResolver";

export const metadata: Metadata = {
  title: "Add Employee - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string }>;
}

const AddEmployeePage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AddEmployeeResolver params={params} />
    </Suspense>
  );
};

export default AddEmployeePage;
