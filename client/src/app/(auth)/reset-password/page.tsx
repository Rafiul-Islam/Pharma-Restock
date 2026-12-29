"use client";

import React from 'react';
import Link from "next/link";
import ResetPasswordForm from "@/app/(auth)/reset-password/ResetPasswordForm";
import {AUTH_ROUTES} from "@/constants/auth";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import {useTranslation} from "react-i18next";

const ResetPasswordPage = () => {
  const {t} = useTranslation();

  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title={t("auth.resetPassword.title")}
        subtitle={t("auth.resetPassword.subtitle")}
      />
      <AuthPageContentContainer.Body>
        <ResetPasswordForm/>
        <div className='text-center text-natural-600'>
          <span suppressHydrationWarning>{t("auth.common.alreadyHaveAccount")}</span>{" "}
          <Link href={AUTH_ROUTES.SIGN_IN} className='text-primary'>
            <span suppressHydrationWarning>{t("auth.common.login")}</span>
          </Link>
        </div>
         <div className='text-center text-natural-600 mt-3'>
            <span suppressHydrationWarning>{t("auth.common.privacyNotePrefix")}</span>{" "}
            <span className="underline underline-offset-4" suppressHydrationWarning>{t("auth.common.privacyPolicy")}</span>
          </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  )
    ;
};

export default ResetPasswordPage;