"use client";

import SigninForm from "@/app/(auth)/signin/SigninForm";
import SocialLoginForm from "@/app/(auth)/signin/SocialLoginForm";
import {useSearchParams} from "next/navigation";
import {useEffect} from "react";
import {toast} from "react-toastify";
import {AUTH_ROUTES} from "@/constants/auth";
import Link from "next/link";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import {useTranslation} from "react-i18next";

export default function SigninClient() {
  const {t} = useTranslation();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const token = searchParams.get("token");

  useEffect(() => {
    if (error) {
      let message = t("auth.common.unknownError");

      switch (error) {
        case "Callback":
          message = t("auth.errors.callback");
          break;
        case "OAuthAccountNotLinked":
          message = t("auth.errors.oauthAccountNotLinked");
          break;
        case "AccessDenied":
          message = t("auth.errors.accessDenied");
          break;
        case "Configuration":
          message = t("auth.errors.configuration");
          break;
      }

      toast.error(message);
    }
  }, [error, t]);

  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header title={t("auth.signin.title")}/>
      <AuthPageContentContainer.Body>
        <SigninForm token={token ?? ""}/>
        <div className='text-center'>
          <Link
            href={AUTH_ROUTES.FORGOT_PASSWORD}
            className='text-primary-500 underline underline-offset-4 hover:opacity-80'
          >
            <span suppressHydrationWarning>{t("auth.signin.forgotPassword")}</span>
          </Link>
        </div>
        <div className="flex items-center justify-center my-4">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="flex-grow border-t border-dotted border-gray-300"></div>
            <span className="text-gray-500 text-sm font-medium px-2" suppressHydrationWarning>{t("auth.common.or")}</span>
            <div className="flex-grow border-t border-dotted border-gray-300"></div>
          </div>
        </div>
        <SocialLoginForm/>
        <div className='text-center text-natural-600 mt-5'>
          <span suppressHydrationWarning>{t("auth.signin.noAccount")}</span>{" "}
          <a href={AUTH_ROUTES.SIGN_UP} className='text-primary-500'>
            <span suppressHydrationWarning>{t("auth.signin.signUp")}</span>
          </a>
        </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

