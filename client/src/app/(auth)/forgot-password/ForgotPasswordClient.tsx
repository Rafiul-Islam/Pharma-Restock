"use client";

import Link from "next/link";
import ForgotPasswordForm from "@/app/(auth)/forgot-password/ForgotPasswordForm";
import {AUTH_ROUTES} from "@/constants/auth";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import {useTranslation} from "react-i18next";

export default function ForgotPasswordClient() {
  const {t} = useTranslation();

  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title={t("auth.forgotPassword.title")}
        subtitle={t("auth.forgotPassword.subtitle")}
      />
      <AuthPageContentContainer.Body>
        <ForgotPasswordForm/>
        <div className="text-center text-natural-600">
          <span suppressHydrationWarning>{t("auth.common.alreadyHaveAccount")}</span>{" "}
          <Link href={AUTH_ROUTES.SIGN_IN} className='text-primary-500'>
            <span suppressHydrationWarning>{t("auth.common.login")}</span>
          </Link>
        </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

