import {signIn, signOut} from "next-auth/react";
import {z} from "zod";
import httpClient from "@/lib/http-client";
import {
  addDeliveryInfoSchema,
  changePasswordSchema,
  ContactUsSchema,
  forgotPasswordSchema,
  newsletterSchema,
  resetPasswordSchema,
  signinSchema,
  signupSchema
} from "@/app/validationSchema";
import {AUTH_API_ENDPOINTS, AUTH_MESSAGES, AUTH_PROVIDERS, AUTH_ROUTES} from "@/constants/auth";
import {USER_ROUTES} from "@/constants/user";
import {LoginResult} from "@/types/auth";
import {isAxiosError} from "@/lib/http-client";
import {UserInfoRespons, UserInfoUpdateRequest, UserInfoUpdateResponse} from "@/types/profile";

type SigninData = z.infer<typeof signinSchema>;
type SignupData = z.infer<typeof signupSchema>;
type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;
type ResetPasswordData = z.infer<typeof resetPasswordSchema>;
type NewsletterData = z.infer<typeof newsletterSchema>;
type ContactUsData = z.infer<typeof ContactUsSchema>;
type ChangePasswordData = z.infer<typeof changePasswordSchema>;
type AddDeliveryInfoSchema = z.infer<typeof addDeliveryInfoSchema>;

export const doCredentialLogin = async ({data}: { data: SigninData }): Promise<LoginResult> => {
  const {email, password, token} = data;
  const result = await signIn(AUTH_PROVIDERS.CREDENTIALS.TYPE, {
    email,
    password,
    token,
    redirect: false,
    callbackUrl: USER_ROUTES.DASHBOARD
  });

  if (result?.error) {
    console.log("Authentication failed:", result.error);
    return {success: false, error: result.error};
  }

  if (result?.ok) {
    const prevFullUrl = sessionStorage.getItem("previousRoute") || "";
    const prevBaseUrl = document.referrer ? new URL(document.referrer).origin : null;
    const currentBaseUrl = window.location.origin;

    if (prevBaseUrl === currentBaseUrl) {
      if (
        prevFullUrl?.includes(AUTH_ROUTES.SIGN_IN) ||
        prevFullUrl?.includes(AUTH_ROUTES.SIGN_UP) ||
        prevFullUrl?.includes(AUTH_ROUTES.FORGOT_PASSWORD) ||
        prevFullUrl?.includes(AUTH_ROUTES.RESET_PASSWORD.ROOT)
      ) {
        window.location.href = '/'
      } else {
        window.history.back();
      }
    } else window.location.href = '/';

    return {success: true, result};
  }

  console.log("Unexpected authentication result:", result);
  return {success: false, error: AUTH_MESSAGES.SIGN_IN.ERROR};
};

export const doLogout = async () => {
  try {
    await signOut({
      redirect: true,
      callbackUrl: window.location.href,
    });
  } catch (error) {
    console.debug(AUTH_MESSAGES.SIGN_OUT.ERROR, error);
  }
}

export const doSignup = async ({data}: { data: SignupData }) => {
  const requestBody = {
    fullName: data.name,
    email: data.email,
    phone: data.phone,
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

export const doContactUs = async ({data}: { data: ContactUsData }) => {
  try {
    await httpClient.post(AUTH_API_ENDPOINTS.CONTACT_US, data);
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

export const doSubscribe = async ({data}: { data: NewsletterData }) => {
  try {
    await httpClient.post(AUTH_API_ENDPOINTS.NEWSLETTER_SUBSCRIBE, data);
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

export const doAddDelivaryInformation = async ({data}: { data: AddDeliveryInfoSchema }) => {
  const requestBody = {
    receiverName: data.receiverName,
    receiverPhone: data.receiverPhone,
    addressLine: data.addressLine,
    district: data.district,
    postalCode: data.postalCode
  }

  try {
    await httpClient.post(AUTH_API_ENDPOINTS.ADD_DELIVERY_INFO, requestBody);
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

export const doUpdateProfileInformation = async ({
  data,
  imageFile,
}: {
  data: UserInfoUpdateRequest;
  imageFile: File | null;
}) => {
  const formData = new FormData();

  formData.append(
    "userUpdateRequest",
    JSON.stringify({
      fullName: data.fullName,
      phone: data.phone,
      gender: data.gender,
      country: data.country,
    })
  );

  if (imageFile) {
    formData.append("image", imageFile);
  }

  try {
    const result  = await httpClient.post<UserInfoUpdateResponse>(
      AUTH_API_ENDPOINTS.UPDATE_PROFILE_INFO,
      formData
    );

    return result.data;
  } catch (error: unknown) {
    let message = AUTH_MESSAGES.GENERIC;

    if (isAxiosError(error)) {
      message =
        (error.response?.data?.error as string) || AUTH_MESSAGES.GENERIC;
    }

    throw new Error(message);
  }
};