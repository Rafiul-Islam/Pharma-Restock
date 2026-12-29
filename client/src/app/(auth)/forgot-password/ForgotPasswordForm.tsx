"use client";

import InputField from "@/components/InputField";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {forgotPasswordSchema} from "@/app/validationSchema";
import {z} from "zod";
import {doForgotPassword} from "@/app/actions/authActions";
import {useRouter} from "next/navigation";
import Swal from "sweetalert2";
import {AUTH_MESSAGES, AUTH_ROUTES} from "@/constants/auth";
import {toast} from "react-toastify";
import {useState} from "react";
import ButtonWithLoader from "@/components/ButtonWithLoader";

type FormData = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordForm = () => {
  const [isProcessign, setProcessign] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<FormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const handleForgotPassword = async (data: FormData) => {
    try {
      setProcessign(true);
      await doForgotPassword({data});
      Swal.fire({
        title: "Success",
        text: AUTH_MESSAGES.FORGOT_PASSWORD.SUCCESS,
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#669f2a",
      }).then((result) => {
        if (result.isConfirmed) router.push(AUTH_ROUTES.SIGN_IN);
        else if (result.isDismissed) reset();
      });
    } catch (error: any) {
      toast.error(error.message || AUTH_MESSAGES.FORGOT_PASSWORD.ERROR);
      console.log(error);
    } finally {
      setProcessign(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(handleForgotPassword)}>
      <InputField
        title="Email"
        inputProps={{
          ...register('email'),
          type: 'email',
          placeholder: "Enter your email",
        }}
        error={errors.email}
      />
      <div className="form-control my-5">
        <ButtonWithLoader
          className="auth-submit-button"
          text="Send Email"
          loadingText="Sending..."
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
};

export default ForgotPasswordForm;