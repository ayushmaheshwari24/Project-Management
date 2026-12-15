import { z } from "zod";
import { AvailableUserRole } from "../utils/constants.js";
import { objectIdSchema } from "./common.validator.js";

export const projectIdParamSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
  }),
});

export const createProjectSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: "Project name is required" })
      .trim()
      .min(2, "Project name must be at least 2 characters")
      .max(100, "Project name cannot exceed 100 characters"),
    description: z.string().trim().max(1000).optional(),
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
  }),
  body: z.object({
    name: z
      .string({ required_error: "Project name is required" })
      .trim()
      .min(2, "Project name must be at least 2 characters")
      .max(100, "Project name cannot exceed 100 characters"),
    description: z.string().trim().max(1000).optional(),
  }),
});

export const addMemberToProjectSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
  }),
  body: z.object({
    email: z
      .string({ required_error: "Member email is required" })
      .trim()
      .toLowerCase()
      .email("Invalid email address"),
    role: z.enum(AvailableUserRole, {
      errorMap: () => ({
        message: `Role must be one of: ${AvailableUserRole.join(", ")}`,
      }),
    }),
  }),
});

export const updateMemberRoleSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    userId: objectIdSchema,
  }),
  body: z.object({
    newRole: z.enum(AvailableUserRole, {
      errorMap: () => ({
        message: `Role must be one of: ${AvailableUserRole.join(", ")}`,
      }),
    }),
  }),
});

export const projectMemberParamsSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    userId: objectIdSchema,
  }),
});