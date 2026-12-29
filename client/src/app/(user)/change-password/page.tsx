import { Metadata } from "next";
import ChangePasswordClient from "@/app/(user)/change-password/ChangePasswordClient";

export const metadata: Metadata = {
  title: "Change Password - Deen Discovery",
};

export default function ChangePasswordPage() {
  return <ChangePasswordClient />;
}
