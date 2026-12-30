import { Metadata } from "next";
import PageCard from "@/components/PageCard";
import CreateShopForm from "@/app/(user)/shops/create/CreateShopForm";

export const metadata: Metadata = {
  title: "Create Store - Pharma Restock",
};

const CreateShopPage = () => {
  return (
    <PageCard title="Create Store" description="Register a new pharmacy shop">
      <CreateShopForm />
    </PageCard>
  );
};

export default CreateShopPage;
