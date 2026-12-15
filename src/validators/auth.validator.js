import { z } from "zod";

export const registerUserSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .toLowerCase()
      .email("Invalid email address"),
    username: z
      .string({ required_error: "Username is required" })
      .trim()
      .toLowerCase()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username cannot exceed 30 characters")
      .regex(
        /^[a-z0-9_]+$/,
        "Username can only contain lowercase letters, numbers, and underscores",
      ),
    password: z
      .string({ required_error: "Password is required" })
      .min(6, "Password must be at least 6 characters"),
    fullName: z.string().trim().min(1, "Full name cannot be empty").optional(),
  }),
});

export const loginUserSchema = z.object({
  body: z
    .object({
      email: z.string().trim().toLowerCase().email("Invalid email address").optional(),
      username: z.string().trim().toLowerCase().min(3).optional(),
      password: z
        .string({ required_error: "Password is required" })
        .min(1, "Password is required"),
    })
    .refine((data) => Boolean(data.email || data.username), {
      message: "Either email or username is required",
      path: ["email"],
    }),
});

export const verifyEmailSchema = z.object({
  params: z.object({
    verificationToken: z
      .string({ required_error: "Verification token is required" })
      .trim()
      .min(1, "Verification token is required"),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .toLowerCase()
      .email("Invalid email address"),
  }),
});

export const resetPasswordSchema = z.object({
  params: z.object({
    resetToken: z
      .string({ required_error: "Reset token is required" })
      .trim()
      .min(1, "Reset token is required"),
  }),
  body: z.object({
    newPassword: z
      .string({ required_error: "New password is required" })
      .min(6, "New password must be at least 6 characters"),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    oldPassword: z
      .string({ required_error: "Old password is required" })
      .min(1, "Old password is required"),
    newPassword: z
      .string({ required_error: "New password is required" })
      .min(6, "New password must be at least 6 characters"),
  }),
});