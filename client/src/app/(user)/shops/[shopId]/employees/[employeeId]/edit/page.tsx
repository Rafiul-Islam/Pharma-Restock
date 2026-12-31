import { Metadata } from "next";
import { Suspense } from "react";
import EditEmployeeResolver from "@/app/(user)/shops/[shopId]/employees/[employeeId]/edit/EditEmployeeResolver";

export const metadata: Metadata = {
  title: "Edit Employee - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string; employeeId: string }>;
}

const EditEmployeePage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <EditEmployeeResolver params={params} />
    </Suspense>
  );
};

export default EditEmployeePage;
