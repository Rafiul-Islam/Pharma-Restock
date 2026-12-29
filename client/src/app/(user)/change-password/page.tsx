import { Metadata } from "next";
import ChangePasswordClient from "@/app/(user)/change-password/ChangePasswordClient";

export const metadata: Metadata = {
  title: "Change Password - Pharma Restock",
};

export default function ChangePasswordPage() {
  return <ChangePasswordClient />;
}
