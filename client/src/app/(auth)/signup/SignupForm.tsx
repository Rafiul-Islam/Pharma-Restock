"use client";

import {doSignup} from "@/app/actions/authActions";
import {signupSchema} from "@/app/validationSchema";
import ButtonWithLoader from "@/components/ButtonWithLoader";
import InputField from "@/components/InputField";
import PasswordInputField from "@/components/PasswordInputField";
import {AUTH_MESSAGES, AUTH_ROUTES} from "@/constants/auth";
import {zodResolver} from "@hookform/resolvers/zod";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {toast} from "react-toastify";
import Swal from "sweetalert2";
import {z} from "zod";

type FormData = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const router = useRouter();
  const [isProcessign, setProcessign] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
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
        title: "Success",
        text: AUTH_MESSAGES.SIGN_UP.SUCCESS,
        icon: "success",
        confirmButtonText: "OK",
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
        title="Name"
        inputProps={{
          ...register("name"),
          type: "text",
          placeholder: "Enter your name",
        }}
        error={errors.name}
      />
      <InputField
        title="Email"
        inputProps={{
          ...register("email"),
          type: "email",
          placeholder: "Enter your email",
        }}
        error={errors.email}
      />
      <PasswordInputField
        title="Password"
        inputProps={{
          ...register("password"),
          placeholder: "Enter your password",
        }}
        error={errors.password}
      />
      <div className="form-control my-5">
        <ButtonWithLoader
          className="auth-submit-button"
          text="Create Account"
          loadingText="Creating account..."
          isLoading={isProcessign}
          disabled={isProcessign}
        />
      </div>
    </form>
  );
};

export default SignupForm;
