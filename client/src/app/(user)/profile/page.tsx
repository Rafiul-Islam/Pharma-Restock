import { Metadata } from "next";
import SectionContainer from "@/components/SectionContainer";
import Header from "@/app/(user)/profile/components/header/Header";
import DeliveryInfoContainer from "./components/delivery-info/DeliveryInfoContainer";

export const metadata: Metadata = {
  title: "Profile - Pharma Restock",
};

const ProfilePage = () => {
  return (
    <div className="pt-20 md:pt-12.5">
      Profile
    </div>
  );
};

export default ProfilePage;