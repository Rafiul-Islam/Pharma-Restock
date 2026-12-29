"use client";

import SignupForm from "@/app/(auth)/signup/SignupForm";
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import {AUTH_ROUTES} from "@/constants/auth";
import {useTranslation} from "react-i18next";

export default function SignupClient() {
  const {t} = useTranslation();

  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title={t("auth.signup.title")}
        subtitle={t("auth.signup.subtitle")}
      />
      <AuthPageContentContainer.Body>
        <SignupForm/>
        <div className='text-center text-natural-600'>
          <span suppressHydrationWarning>{t("auth.common.alreadyHaveAccount")}</span>{" "}
          <a href={AUTH_ROUTES.SIGN_IN} className='text-primary-500'>
            <span suppressHydrationWarning>{t("auth.common.login")}</span>
          </a>
          <p className='text-center mt-3' suppressHydrationWarning>
            {t("auth.common.privacyNote")}
          </p>
        </div>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

