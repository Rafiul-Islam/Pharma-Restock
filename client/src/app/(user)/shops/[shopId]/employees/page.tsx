import { Metadata } from "next";
import { Suspense } from "react";
import EmployeesResolver from "@/app/(user)/shops/[shopId]/employees/EmployeesResolver";

export const metadata: Metadata = {
  title: "Shop Employees - Pharma Restock",
};

interface Props {
  params: Promise<{ shopId: string }>;
}

const EmployeesPage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading employees...</p>}>
      <EmployeesResolver params={params} />
    </Suspense>
  );
};

export default EmployeesPage;
