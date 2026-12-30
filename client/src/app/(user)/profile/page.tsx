import { Metadata } from "next";
import PageCard from "@/components/PageCard";

export const metadata: Metadata = {
  title: "Profile - Pharma Restock",
};

const ProfilePage = () => {
  return (
    <PageCard title="Profile">
      Profile
    </PageCard>
  );
};

export default ProfilePage;
