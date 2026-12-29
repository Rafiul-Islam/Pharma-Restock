"use client";

import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {resetPasswordSchema} from "@/app/validationSchema";
import {z} from "zod";
import PasswordInputField from "@/components/PasswordInputField";
import {doResetPassword} from "@/app/actions/authActions";
import {useRouter, useSearchParams} from "next/navigation";
import ButtonWithLoader from "@/components/ButtonWithLoader";
import {useState} from "react";
import Swal from "sweetalert2";
import {AUTH_MESSAGES, AUTH_ROUTES} from "@/constants/auth";
import {toast} from "react-toastify";
import {useTranslation} from "react-i18next";

type FormData = z.infer<typeof resetPasswordSchema>;

const ResetPasswordForm = () => {
  const {t} = useTranslation();
  const [isProcessign, setProcessign] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<FormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const handleResetPassword = async (data: FormData) => {
    try {
      setProcessign(true);
      await doResetPassword({
        data: {
          newPassword: data.newPassword,
          confirmPassword: data.confirmPassword,
          token: token,
        },
      });
      Swal.fire({
        title: t("auth.common.success"),
        text: AUTH_MESSAGES.RESET_PASSWORD.SUCCESS,
        icon: "success",
        confirmButtonText: t("auth.common.ok"),
        confirmButtonColor: "#669f2a",
      }).then((result) => {
        if (result.isConfirmed) router.push(AUTH_ROUTES.SIGN_IN);
        else if (result.isDismissed) reset();
      });
    } catch (error: any) {
      toast.error(error.message || AUTH_MESSAGES.RESET_PASSWORD.ERROR);
      console.log(error);
    } finally {
      setProcessign(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleResetPassword)}>
      <PasswordInputField
        title={t("auth.fields.password")}
        inputProps={{
          ...register("newPassword"),
          type: "newPassword",
          placeholder: t("auth.resetPassword.newPasswordPlaceholder"),
        }}
        error={errors.newPassword}
      />
      <PasswordInputField
        title={t("auth.resetPassword.reEnterPassword")}
        inputProps={{
          ...register("confirmPassword"),
          type: "confirmPassword",
          placeholder: t("auth.resetPassword.reEnterPasswordPlaceholder"),
        }}
        error={errors.confirmPassword}
      />
      <div className="form-control my-5">
        <ButtonWithLoader
          className="auth-submit-button"
          text={t("auth.resetPassword.resetPassword")}
          loadingText={t("auth.resetPassword.resetting")}
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
};

export default ResetPasswordForm;
