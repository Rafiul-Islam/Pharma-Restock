import {signIn, signOut} from "next-auth/react";
import {z} from "zod";
import httpClient, {isAxiosError} from "@/lib/http-client";
import {
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  signinSchema,
  signupSchema
} from "@/app/validationSchema";
import {AUTH_API_ENDPOINTS, AUTH_MESSAGES, AUTH_PROVIDERS, AUTH_ROUTES} from "@/constants/auth";
import {USER_ROUTES} from "@/constants/user";
import {LoginResult} from "@/types/auth";

type SigninData = z.infer<typeof signinSchema>;
type SignupData = z.infer<typeof signupSchema>;
type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;
type ResetPasswordData = z.infer<typeof resetPasswordSchema>;
type ChangePasswordData = z.infer<typeof changePasswordSchema>;

export const doCredentialLogin = async ({data, callbackUrl}: { data: SigninData; callbackUrl?: string }): Promise<LoginResult> => {
  const {email, password, token} = data;
  const result = await signIn(AUTH_PROVIDERS.CREDENTIALS.TYPE, {
    email,
    password,
    token,
    redirect: false,
    callbackUrl: callbackUrl || USER_ROUTES.DASHBOARD
  });

  if (result?.error) {
    console.log("Authentication failed:", result.error);
    return {success: false, error: result.error};
  }

  if (result?.ok) {
    window.location.href = callbackUrl || USER_ROUTES.DASHBOARD;

    return {success: true, result};
  }

  console.log("Unexpected authentication result:", result);
  return {success: false, error: AUTH_MESSAGES.SIGN_IN.ERROR};
};

export const doLogout = async () => {
  try {
    await signOut({
      redirect: true,
      callbackUrl: `${window.location.origin}${AUTH_ROUTES.SIGN_IN}`,
    });
  } catch (error) {
    console.debug(AUTH_MESSAGES.SIGN_OUT.ERROR, error);
  }
}

export const doSignup = async ({data}: { data: SignupData }) => {
  const requestBody = {
    fullName: data.name,
    email: data.email,
    password: data.password,
  }

  try {
    await httpClient.post(AUTH_API_ENDPOINTS.SIGN_UP, requestBody);
    return true;
  } catch (error: unknown) {
    let message = AUTH_MESSAGES.GENERIC;

    if (isAxiosError(error)) {
      message = error?.response?.data?.error as string || AUTH_MESSAGES.GENERIC;
    }

    console.log(message);
    throw new Error(message);
  }
}

export const doForgotPassword = async ({data}: { data: ForgotPasswordData }) => {
  try {
    await httpClient.post(AUTH_API_ENDPOINTS.FORGOT_PASSWORD, {email: data.email});
    return true;
  } catch (error: unknown) {
    let message = AUTH_MESSAGES.FORGOT_PASSWORD.ERROR;
    if (isAxiosError(error)) {
      message = error.response?.data?.error || message;
    }
    throw new Error(message);
  }
}

export const doResetPassword = async ({data}: { data: ResetPasswordData }) => {
  try {
    await httpClient.post(AUTH_API_ENDPOINTS.RESET_PASSWORD, {
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword,
      token: data.token
    });
    return true;
  } catch (error: unknown) {
    let message = AUTH_MESSAGES.RESET_PASSWORD.ERROR;
    if (isAxiosError(error)) {
      message = error.response?.data?.error || message;
    }
    throw new Error(message);
  }
}

export const doChangePassword = async ({data}: { data: ChangePasswordData }) => {
  const requestBody = {
    currentPassword: data.currentPassword,
    newPassword: data.newPassword,
    confirmPassword: data.confirmNewPassword
  }

  try {
    await httpClient.post(AUTH_API_ENDPOINTS.CHANGE_PASSWORD, requestBody);
    return true;
  } catch (error: unknown) {
    let message = AUTH_MESSAGES.GENERIC;

    if (isAxiosError(error)) {
      message = error?.response?.data?.error as string || AUTH_MESSAGES.GENERIC;
    }

    console.log(message);
    throw new Error(message);
  }
}