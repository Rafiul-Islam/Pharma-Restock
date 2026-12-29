import { Metadata } from "next";
import ForgotPasswordClient from "@/app/(auth)/forgot-password/ForgotPasswordClient";

export const metadata: Metadata = {
  title: "Forgot Password - Pharma Restock",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
