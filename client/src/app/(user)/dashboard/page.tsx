import { Metadata } from "next";
import DashboardClient from "@/app/(user)/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard - Pharma Restock",
};

const DashboardPage = () => {
  return <DashboardClient />;
};

export default DashboardPage;
