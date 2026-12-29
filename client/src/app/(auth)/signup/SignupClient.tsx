"use client";

import SignupForm from "@/app/(auth)/signup/SignupForm";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import {AUTH_ROUTES} from "@/constants/auth";

export default function SignupClient() {
  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title="Create an Account"
        subtitle="Sign up to get started"
      />
      <AuthPageContentContainer.Body>
        <SignupForm/>
        <div className='text-center text-natural-600'>
          <span>Already have an account?</span>{" "}
          <a href={AUTH_ROUTES.SIGN_IN} className='text-primary-500'>
            <span>Login</span>
          </a>
          <p className='text-center mt-3'>
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

