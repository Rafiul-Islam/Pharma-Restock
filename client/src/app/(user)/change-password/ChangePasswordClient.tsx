"use client";

import React from 'react';
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import ChangePasswordForm from "@/app/(user)/change-password/ChangePasswordForm";
import {useTranslation} from "react-i18next";

export default function ChangePasswordClient() {
  const {t} = useTranslation();

  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title={t("auth.changePassword.title")}
        subtitle={t("auth.changePassword.subtitle")}
      />
      <AuthPageContentContainer.Body>
        <ChangePasswordForm/>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

