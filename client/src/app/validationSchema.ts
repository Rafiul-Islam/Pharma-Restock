import {z} from "zod";
import {
  AUTH_FIELD_VALIDATION_MESSAGE,
  DELIVERY_FIELD_VALIDATION_MESSAGE,
  PROFILE_UPDATE_VALIDATION_MESSAGE
} from "@/constants/auth";

const passwordSchema = z
.string()
.trim()
.min(6, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.MIN_LENGTH,
})
.max(12, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.MAX_LENGTH,
})
.regex(/[A-Z]/, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.UPPERCASE,
})
.regex(/[a-z]/, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.LOWERCASE,
})
.regex(/[0-9]/, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.NUMBER,
})
.regex(/[^A-Za-z0-9]/, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.SPECIAL_CHAR,
});

const phoneSchema = z.string().trim().max(
  15,
  {message: AUTH_FIELD_VALIDATION_MESSAGE.PHONE.MAX}
);

const emailSchema = z
.string()
.trim()
.max(50, {message: AUTH_FIELD_VALIDATION_MESSAGE.EMAIL.MAX})
.email({message: AUTH_FIELD_VALIDATION_MESSAGE.EMAIL.INVALID})
.regex(
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  {message: AUTH_FIELD_VALIDATION_MESSAGE.EMAIL.FORMAT}
);

export const signupSchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, {message: AUTH_FIELD_VALIDATION_MESSAGE.NAME.REQUIRED})
  .min(5, {message: AUTH_FIELD_VALIDATION_MESSAGE.NAME.MIN})
  .max(30, {message: AUTH_FIELD_VALIDATION_MESSAGE.NAME.MAX}),

  email: emailSchema,
  phone: phoneSchema,
  gender: z.enum(["male", "female", "other"]).optional(),
  country: z.string(),
  password: passwordSchema,
});

export const signinSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  token: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  newPassword: passwordSchema,
  confirmPassword: passwordSchema,
  token: z.string().optional(),
});

export const newsletterSchema = z.object({
  email: emailSchema,
});

export const ContactUsSchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, {message: AUTH_FIELD_VALIDATION_MESSAGE.NAME.REQUIRED})
  .min(5, {message: AUTH_FIELD_VALIDATION_MESSAGE.NAME.MIN})
  .max(30, {message: AUTH_FIELD_VALIDATION_MESSAGE.NAME.MAX}),

  email: emailSchema,

  phoneNumber: phoneSchema,
  message: z
  .string()
  .trim()
  .min(1, {message: AUTH_FIELD_VALIDATION_MESSAGE.MESSAGE.REQUIRED})
  .min(10, {message: AUTH_FIELD_VALIDATION_MESSAGE.MESSAGE.MIN})
  .max(1000, {message: AUTH_FIELD_VALIDATION_MESSAGE.MESSAGE.MAX}),
});

export const changePasswordSchema = z
.object({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
  confirmNewPassword: passwordSchema,
})
.refine((data) => data.newPassword === data.confirmNewPassword, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.MISMATCH,
  path: ["confirmNewPassword"],
});

export const addDeliveryInfoSchema = z.object({
  receiverName: z.string().min(1, DELIVERY_FIELD_VALIDATION_MESSAGE.RECEIVER_NAME.REQUIRED),
  receiverPhone: phoneSchema,
  addressLine: z.string().min(1, DELIVERY_FIELD_VALIDATION_MESSAGE.ADDRESS_LINE.REQUIRED),
  district: z.string().min(1, DELIVERY_FIELD_VALIDATION_MESSAGE.DISTRICT.REQUIRED),
  postalCode: z.string().min(1, DELIVERY_FIELD_VALIDATION_MESSAGE.POSTAL_CODE.REQUIRED),
});

export const updateUserInfoSchema = z.object({
  fullName: z.string().min(1, PROFILE_UPDATE_VALIDATION_MESSAGE.FULLNAME.REQUIRED),
  phone: phoneSchema,
  gender: z.enum(["male", "female", "other"]),
  country: z.string(),
});