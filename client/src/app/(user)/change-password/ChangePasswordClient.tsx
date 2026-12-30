"use client";

import React from 'react';
import PageCard from "@/components/PageCard";
import ChangePasswordForm from "@/app/(user)/change-password/ChangePasswordForm";

export default function ChangePasswordClient() {
  return (
    <PageCard title="Change Password" description="Update your account password">
      <ChangePasswordForm/>
    </PageCard>
  );
}

