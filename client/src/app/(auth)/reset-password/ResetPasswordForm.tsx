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

type FormData = z.infer<typeof resetPasswordSchema>;

const ResetPasswordForm = () => {
  const [isProcessign, setProcessign] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("reset-password-token") || "";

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
        title: "Success",
        text: AUTH_MESSAGES.RESET_PASSWORD.SUCCESS,
        icon: "success",
        confirmButtonText: "OK",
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
        title="Password"
        inputProps={{
          ...register("newPassword"),
          type: "newPassword",
          placeholder: "Enter new password",
        }}
        error={errors.newPassword}
      />
      <PasswordInputField
        title="Confirm Password"
        inputProps={{
          ...register("confirmPassword"),
          type: "confirmPassword",
          placeholder: "Re-enter new password",
        }}
        error={errors.confirmPassword}
      />
      <div className="form-control my-5">
        <ButtonWithLoader
          className="auth-submit-button"
          text="Reset Password"
          loadingText="Resetting..."
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
};

export default ResetPasswordForm;
