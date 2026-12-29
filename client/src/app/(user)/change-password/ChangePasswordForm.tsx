'use client';

import {z} from "zod";
import {changePasswordSchema} from "@/app/validationSchema";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import PasswordInputField from "@/components/PasswordInputField";
import {doChangePassword} from "@/app/actions/authActions";
import {AUTH_MESSAGES} from "@/constants/auth";
import {useState} from "react";
import {toast} from "react-toastify";
import ButtonWithLoader from "@/components/ButtonWithLoader";
import {useTranslation} from "react-i18next";
import Swal from "sweetalert2";

type FormData = z.infer<typeof changePasswordSchema>;

const ChangePasswordForm = () => {
  const {t} = useTranslation();
  const [isProcessign, setProcessign] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<FormData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const handleChangePassword = async (data: FormData) => {
    try {
      setProcessign(true);
      await doChangePassword({ data });

      Swal.fire({
        title: t("auth.common.success"),
        text: AUTH_MESSAGES.CHANGE_PASSWORD.SUCCESS,
        icon: "success",
        confirmButtonText: t("auth.common.ok"),
        confirmButtonColor: "#669f2a",
      }).then((result) => {
        if (result.isConfirmed) {
          reset();
        } else if (result.isDismissed) {
          reset();
        }
      });
    } catch (error: any) {
      console.log(error);
      toast.error(error.message || AUTH_MESSAGES.CHANGE_PASSWORD.FAILURE);
    } finally {
      setTimeout(() => {
        setProcessign(false);
      }, 200);
    }
  }

  return (
    <form onSubmit={handleSubmit((data) => handleChangePassword(data))}>
      <PasswordInputField
        title={t("auth.fields.currentPassword")}
        inputProps={{
          ...register('currentPassword'),
          placeholder: t("auth.placeholders.currentPassword"),
        }}
        error={errors.currentPassword}
      />
      <PasswordInputField
        title={t("auth.fields.newPassword")}
        inputProps={{
          ...register('newPassword'),
          placeholder: t("auth.placeholders.newPassword"),
        }}
        error={errors.newPassword}
      />
      <PasswordInputField
        title={t("auth.fields.confirmNewPassword")}
        inputProps={{
          ...register('confirmNewPassword'),
          placeholder: t("auth.placeholders.confirmNewPassword"),
        }}
        error={errors.confirmNewPassword}
      />
      <div className="form-control mt-5 mb-4">
        <ButtonWithLoader
          className="auth-submit-button"
          text={t("auth.fields.changePassword")}
          loadingText={t("auth.fields.changingPassword")}
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
}

export default ChangePasswordForm;