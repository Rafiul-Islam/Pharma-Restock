import { Metadata } from "next";
import ForgotPasswordClient from "@/app/(auth)/forgot-password/ForgotPasswordClient";

export const metadata: Metadata = {
  title: "Forgot Password - Deen Discovery",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
