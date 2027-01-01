import { Metadata } from "next";
import PageCard from "@/components/PageCard";
import ProfileClient from "@/app/(user)/profile/ProfileClient";

export const metadata: Metadata = {
  title: "Profile - Pharma Restock",
};

const ProfilePage = () => {
  return (
    <PageCard title="Profile" description="Your account information">
      <ProfileClient />
    </PageCard>
  );
};

export default ProfilePage;
