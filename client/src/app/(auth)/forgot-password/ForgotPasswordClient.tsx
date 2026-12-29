"use client";

import Link from "next/link";
import ForgotPasswordForm from "@/app/(auth)/forgot-password/ForgotPasswordForm";
import {AUTH_ROUTES} from "@/constants/auth";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";

export default function ForgotPasswordClient() {
  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title="Forgot Password"
        subtitle="Enter your email to reset your password"
      />
      <AuthPageContentContainer.Body>
        <ForgotPasswordForm/>
        <div className="text-center text-natural-600">
          <span>Already have an account?</span>{" "}
          <Link href={AUTH_ROUTES.SIGN_IN} className='text-primary-500'>
            <span>Login</span>
          </Link>
        </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

