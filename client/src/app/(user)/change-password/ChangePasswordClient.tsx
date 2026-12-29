"use client";

import React from 'react';
import {AuthPageContentContainer} from "@/components/auth/AuthPageContentContainer";
import ChangePasswordForm from "@/app/(user)/change-password/ChangePasswordForm";

export default function ChangePasswordClient() {
  return (
    <AuthPageContentContainer>
      <AuthPageContentContainer.Header
        title="Change Password"
        subtitle="Update your account password"
      />
      <AuthPageContentContainer.Body>
        <ChangePasswordForm/>
      </AuthPageContentContainer.Body>
    </AuthPageContentContainer>
  );
}

