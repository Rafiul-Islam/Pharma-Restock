import {z} from "zod";
import {
  AUTH_FIELD_VALIDATION_MESSAGE,
  PROFILE_UPDATE_VALIDATION_MESSAGE
} from "@/constants/auth";

const passwordSchema = z
.string()
.trim()
.min(6, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.MIN_LENGTH,
})
.max(30, {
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

export const resetPasswordSchema = z
.object({
  newPassword: passwordSchema,
  confirmPassword: passwordSchema,
  token: z.string().optional(),
})
.refine((data) => data.newPassword === data.confirmPassword, {
  message: AUTH_FIELD_VALIDATION_MESSAGE.PASSWORD.MISMATCH,
  path: ["confirmPassword"],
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

export const updateUserInfoSchema = z.object({
  fullName: z.string().min(1, PROFILE_UPDATE_VALIDATION_MESSAGE.FULLNAME.REQUIRED),
  phone: phoneSchema,
  gender: z.enum(["male", "female", "other"]),
  country: z.string(),
});

export const shopCreateSchema = z.object({
  name: z
  .string()
  .trim()
  .min(3, {message: "Shop name must be between 3 and 255 characters."})
  .max(255, {message: "Shop name must be between 3 and 255 characters."}),

  area: z
  .string()
  .trim()
  .min(3, {message: "Area must be between 3 and 255 characters."})
  .max(255, {message: "Area must be between 3 and 255 characters."}),

  city: z
  .string()
  .trim()
  .min(3, {message: "City must be between 3 and 255 characters."})
  .max(255, {message: "City must be between 3 and 255 characters."}),

  district: z
  .string()
  .trim()
  .min(3, {message: "District must be between 3 and 255 characters."})
  .max(255, {message: "District must be between 3 and 255 characters."}),

  address: z
  .string()
  .trim()
  .min(5, {message: "Address must be between 5 and 500 characters."})
  .max(500, {message: "Address must be between 5 and 500 characters."}),
});

export const orderAddSchema = z.object({
  title: z
  .string()
  .trim()
  .min(3, {message: "Order name must be between 3 and 255 characters."})
  .max(255, {message: "Order name must be between 3 and 255 characters."}),
});

export const orderMedicinesSchema = z.object({
  medicines: z
  .array(
    z.object({
      medicineId: z
      .string()
      .trim()
      .min(1, {message: "Medicine is required."}),

      quantity: z
      .number({error: "Quantity is required."})
      .int({message: "Quantity must be a whole number."})
      .positive({message: "Quantity must be greater than 0."}),
    })
  )
  .min(1, {message: "Add at least one medicine."}),
});

export const employeeAddSchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, {message: "Name is required"})
  .min(3, {message: "Name must be 3 to 255 characters long"})
  .max(255, {message: "Name must be 3 to 255 characters long"}),

  email: z
  .string()
  .trim()
  .min(1, {message: "Email is required"})
  .email({message: "Email must be valid"})
  .refine((value) => value === value.toLowerCase(), {
    message: "Email must be in lowercase",
  }),

  password: z
  .string()
  .trim()
  .min(1, {message: "Password cannot be empty"})
  .min(6, {message: "Password must be between 6 and 30 characters"})
  .max(30, {message: "Password must be between 6 and 30 characters"})
  .regex(/[A-Z]/, {message: "Password must contain at least one uppercase letter"})
  .regex(/[a-z]/, {message: "Password must contain at least one lowercase letter"})
  .regex(/\d/, {message: "Password must contain at least one digit"})
  .regex(/[^A-Za-z0-9]/, {message: "Password must contain at least one special character"}),

  role: z
  .string()
  .trim()
  .min(1, {message: "Role is required"}),
});

export const memberAddSchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, {message: "Name is required"})
  .min(3, {message: "Name must be 3 to 255 characters long"})
  .max(255, {message: "Name must be 3 to 255 characters long"}),

  email: z
  .string()
  .trim()
  .min(1, {message: "Email is required"})
  .email({message: "Email must be valid"})
  .refine((value) => value === value.toLowerCase(), {
    message: "Email must be in lowercase",
  }),

  password: z
  .string()
  .trim()
  .min(1, {message: "Password cannot be empty"})
  .min(6, {message: "Password must be between 6 and 30 characters"})
  .max(30, {message: "Password must be between 6 and 30 characters"})
  .regex(/[A-Z]/, {message: "Password must contain at least one uppercase letter"})
  .regex(/[a-z]/, {message: "Password must contain at least one lowercase letter"})
  .regex(/\d/, {message: "Password must contain at least one digit"})
  .regex(/[^A-Za-z0-9]/, {message: "Password must contain at least one special character"}),

  role: z
  .string()
  .trim()
  .min(1, {message: "Role is required"}),
});

export const employeeEditSchema = z.object({
  role: z
  .string()
  .trim()
  .min(1, {message: "Role is required."}),
});

export const memberEditSchema = z.object({
  role: z
  .string()
  .trim()
  .min(1, {message: "Role is required."}),
});

export const medicineCompanySchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, {message: "Company name is required"})
  .max(255, {message: "Company name must not exceed 255 characters"}),

  email: z
  .string()
  .trim()
  .min(1, {message: "Email is required"})
  .email({message: "Please provide a valid email address"}),

  website: z
  .string()
  .trim()
  .min(1, {message: "Website is required"})
  .url({message: "Please provide a valid URL (e.g., https://www.example.com)"}),

  phoneNumber: z
  .string()
  .trim()
  .min(1, {message: "Phone number is required"})
  .regex(/^(?:\+?88)?01[3-9]\d{8}$/, {
    message: "Please provide a valid Bangladeshi phone number",
  }),

  officeAddress: z
  .string()
  .trim()
  .min(1, {message: "Office address is required"})
  .max(1000, {message: "Office address must not exceed 1000 characters"}),
});

export const medicineSchema = z.object({
  name: z
  .string()
  .trim()
  .min(3, {message: "Medicine name must be between 3 and 100 characters"})
  .max(100, {message: "Medicine name must be between 3 and 100 characters"}),

  power: z
  .number({error: "Power/strength is required"})
  .int({message: "Power must be a whole number"})
  .min(0, {message: "Power must be zero or a positive number"}),
});

export const medicineWithCompanySchema = z.object({
  name: z
  .string()
  .trim()
  .min(3, {message: "Medicine name must be between 3 and 100 characters"})
  .max(100, {message: "Medicine name must be between 3 and 100 characters"}),

  power: z
  .number({error: "Power/strength is required"})
  .int({message: "Power must be a whole number"})
  .min(0, {message: "Power must be zero or a positive number"}),

  companyId: z
  .string()
  .trim()
  .min(1, {message: "Company is required"}),
});

export const representativeAddSchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, {message: "Representative name is required"})
  .min(3, {message: "Representative name must be 3 to 255 characters long"})
  .max(255, {message: "Representative name must be 3 to 255 characters long"}),

  email: z
  .string()
  .trim()
  .min(1, {message: "Representative email is required"})
  .email({message: "Representative email must be valid"})
  .refine((value) => value === value.toLowerCase(), {
    message: "Representative email must be in lowercase",
  }),

  phone: z
  .string()
  .trim()
  .min(1, {message: "Representative phone number is required"})
  .regex(/^(?:\+?88)?01[3-9]\d{8}$/, {
    message: "Please provide a valid Bangladeshi phone number",
  }),
});