"use client";

import { doSignup } from "@/app/actions/authActions";
import { signupSchema } from "@/app/validationSchema";
import ButtonWithLoader from "@/components/ButtonWithLoader";
import { DropdownField } from "@/components/DropdownField";
import InputField from "@/components/InputField";
import PasswordInputField from "@/components/PasswordInputField";
import { AUTH_MESSAGES, AUTH_ROUTES, COUNTRY_OPTIONS } from "@/constants/auth";
import { GENDERS } from "@/constants/quiz";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { z } from "zod";
import {useTranslation} from "react-i18next";

type FormData = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const {t} = useTranslation();
  const router = useRouter();
  const [isProcessign, setProcessign] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      country: "Bangladesh",
      gender: "male",
    },
  });

  const handleSignup = async (data: FormData) => {
    try {
      setProcessign(true);
      await doSignup({ data });

      Swal.fire({
        title: t("auth.common.success"),
        text: AUTH_MESSAGES.SIGN_UP.SUCCESS,
        icon: "success",
        confirmButtonText: t("auth.common.ok"),
        confirmButtonColor: "#669f2a",
      }).then((result) => {
        if (result.isConfirmed) {
          reset();
          router.push(AUTH_ROUTES.SIGN_IN);
        } else if (result.isDismissed) {
          reset();
        }
      });
    } catch (error: any) {
      console.log(error);
      toast.error(error.message || AUTH_MESSAGES.SIGN_UP.FAILURE);
    } finally {
      setTimeout(() => {
        setProcessign(false);
      }, 200);
    }
  };

  return (
    <form onSubmit={handleSubmit((data) => handleSignup(data))}>
      <InputField
        title={t("auth.fields.name")}
        inputProps={{
          ...register("name"),
          type: "text",
          placeholder: t("auth.placeholders.name"),
        }}
        error={errors.name}
      />
      <InputField
        title={t("auth.fields.email")}
        inputProps={{
          ...register("email"),
          type: "email",
          placeholder: t("auth.placeholders.email"),
        }}
        error={errors.email}
      />
      <InputField
        title={t("auth.fields.phone")}
        inputProps={{
          ...register("phone"),
          type: "number",
          placeholder: t("auth.placeholders.phone"),
        }}
        error={errors.phone}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <DropdownField
              label={t("auth.fields.genderOptional")}
              value={field.value || ""}
              onChange={field.onChange}
              options={GENDERS}
            />
          )}
        />

        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <DropdownField
              label={t("auth.fields.country")}
              value={field.value}
              onChange={field.onChange}
              options={COUNTRY_OPTIONS}
            />
          )}
        />
      </div>
      <PasswordInputField
        title={t("auth.fields.password")}
        inputProps={{
          ...register("password"),
          placeholder: t("auth.placeholders.password"),
        }}
        error={errors.password}
      />
      <div className="form-control my-5">
        <ButtonWithLoader
          className="auth-submit-button"
          text={t("auth.signup.createAccount")}
          loadingText={t("auth.signup.creatingAccount")}
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
};

export default SignupForm;
