"use client";

import SigninForm from "@/app/(auth)/signin/SigninForm";
import SocialLoginForm from "@/app/(auth)/signin/SocialLoginForm";
import {useSearchParams} from "next/navigation";
import {useEffect} from "react";
import {toast} from "react-toastify";
import {AUTH_ROUTES} from "@/constants/auth";
import Link from "next/link";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";

export default function SigninClient() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const token = searchParams.get("email-verification-token");
  const callbackUrl = searchParams.get("callbackUrl") ?? undefined;

  useEffect(() => {
    if (error) {
      let message = "An unknown error occurred.";

      switch (error) {
        case "Callback":
          message = "Something went wrong during sign in. Please try again.";
          break;
        case "OAuthAccountNotLinked":
          message = "This account is linked with a different sign-in method.";
          break;
        case "AccessDenied":
          message = "Access denied.";
          break;
        case "Configuration":
          message = "There is a problem with the server configuration.";
          break;
      }

      toast.error(message);
    }
  }, [error]);

  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header title="Sign In"/>
      <AuthPageContentContainer.Body>
        <SigninForm token={token ?? ""} callbackUrl={callbackUrl}/>
        <div className='text-center'>
          <Link
            href={AUTH_ROUTES.FORGOT_PASSWORD}
            className='text-primary-500 underline underline-offset-4 hover:opacity-80'
          >
            <span>Forgot password?</span>
          </Link>
        </div>
        <div className="flex items-center justify-center my-4">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="flex-grow border-t border-dotted border-gray-300"></div>
            <span className="text-gray-500 text-sm font-medium px-2">OR</span>
            <div className="flex-grow border-t border-dotted border-gray-300"></div>
          </div>
        </div>
        <div className='text-center text-natural-600 mt-5'>
          <span>Don&apos;t have an account?</span>{" "}
          <a href={AUTH_ROUTES.SIGN_UP} className='text-primary-500'>
            <span>Sign Up</span>
          </a>
        </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

