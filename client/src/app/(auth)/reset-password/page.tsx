"use client";

import React from 'react';
import Link from "next/link";
import ResetPasswordForm from "@/app/(auth)/reset-password/ResetPasswordForm";
import {AUTH_ROUTES} from "@/constants/auth";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";

const ResetPasswordPage = () => {
  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title="Reset Password"
        subtitle="Enter your new password below"
      />
      <AuthPageContentContainer.Body>
        <ResetPasswordForm/>
        <div className='text-center text-natural-600'>
          <span>Already have an account?</span>{" "}
          <Link href={AUTH_ROUTES.SIGN_IN} className='text-primary'>
            <span>Login</span>
          </Link>
        </div>
         <div className='text-center text-natural-600 mt-3'>
            <span>By continuing, you agree to our</span>{" "}
            <span className="underline underline-offset-4">Privacy Policy</span>
          </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  )
    ;
};

export default ResetPasswordPage;