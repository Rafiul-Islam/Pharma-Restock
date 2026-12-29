'use client';

import {z} from "zod";
import {signinSchema} from "@/app/validationSchema";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import InputField from "@/components/InputField";
import PasswordInputField from "@/components/PasswordInputField";
import {doCredentialLogin} from "@/app/actions/authActions";
import Link from "next/link";
import {AUTH_ROUTES} from "@/constants/auth";
import {useState} from "react";
import {toast} from "react-toastify";
import ButtonWithLoader from "@/components/ButtonWithLoader";

interface Props {
  token: string
  callbackUrl?: string
}

type FormData = z.infer<typeof signinSchema>;

const SigninForm = ({token, callbackUrl}: Props) => {
  const [isProcessign, setProcessign] = useState(false);
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<FormData>({
    resolver: zodResolver(signinSchema),
  });

  const handleCredentialLogin = async (data: FormData) => {
    setProcessign(true);
    const result = await doCredentialLogin({
      data: {...data, token},
      callbackUrl,
    });
    if (result.error) toast.error(result.error);
    setTimeout(() => {
      setProcessign(false);
    }, 400);
  }

  return (
    <form onSubmit={handleSubmit((data) => handleCredentialLogin(data))}>
      <InputField
        title="Email"
        inputProps={{
          ...register('email'),
          type: 'email',
          placeholder: "Enter your email",
        }}
        error={errors.email}
      />
      <PasswordInputField
        title="Password"
        inputProps={{
          ...register('password'),
          placeholder: "Enter your password",
        }}
        error={errors.password}
      />
      <div className="form-control mt-5 mb-4">
        <ButtonWithLoader
          className="auth-submit-button"
          text="Login"
          loadingText="Logging in..."
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
}

export default SigninForm;