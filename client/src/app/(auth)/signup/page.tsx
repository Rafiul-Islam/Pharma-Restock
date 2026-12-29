import { Metadata } from "next";
import SignupClient from "@/app/(auth)/signup/SignupClient";

export const metadata: Metadata = {
  title: "Sign Up - Pharma Restock",
};

export default function SignupPage() {
  return <SignupClient />;
}
