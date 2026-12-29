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
import Swal from "sweetalert2";

type FormData = z.infer<typeof changePasswordSchema>;

const ChangePasswordForm = () => {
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
        title: "Success",
        text: AUTH_MESSAGES.CHANGE_PASSWORD.SUCCESS,
        icon: "success",
        confirmButtonText: "OK",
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
        title="Current Password"
        inputProps={{
          ...register('currentPassword'),
          placeholder: "Enter current password",
        }}
        error={errors.currentPassword}
      />
      <PasswordInputField
        title="New Password"
        inputProps={{
          ...register('newPassword'),
          placeholder: "Enter new password",
        }}
        error={errors.newPassword}
      />
      <PasswordInputField
        title="Confirm New Password"
        inputProps={{
          ...register('confirmNewPassword'),
          placeholder: "Re-enter new password",
        }}
        error={errors.confirmNewPassword}
      />
      <div className="form-control mt-5 mb-4">
        <ButtonWithLoader
          className="auth-submit-button"
          text="Change Password"
          loadingText="Changing..."
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
}

export default ChangePasswordForm;