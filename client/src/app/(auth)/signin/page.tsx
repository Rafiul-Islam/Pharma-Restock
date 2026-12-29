import { Metadata } from "next";
import SigninClient from "@/app/(auth)/signin/SigninClient";

export const metadata: Metadata = {
  title: "Sign In - Deen Discovery",
};

export default function SigninPage() {
  return <SigninClient />;
}
