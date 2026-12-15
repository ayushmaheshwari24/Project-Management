import { z } from "zod";
import { AvailableTaskStatus } from "../utils/constants.js";
import { objectIdSchema } from "./common.validator.js";

export const taskProjectParamSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
  }),
});

export const taskParamsSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    taskId: objectIdSchema,
  }),
});

export const subTaskParamsSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    subTaskId: objectIdSchema,
  }),
});

export const createTaskSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
  }),
  body: z.object({
    title: z
      .string({ required_error: "Task title is required" })
      .trim()
      .min(2, "Task title must be at least 2 characters")
      .max(150, "Task title cannot exceed 150 characters"),
    description: z.string().trim().max(2000).optional(),
    assignedTo: objectIdSchema.optional(),
    status: z
      .enum(AvailableTaskStatus, {
        errorMap: () => ({
          message: `Status must be one of: ${AvailableTaskStatus.join(", ")}`,
        }),
      })
      .optional(),
  }),
});

export const updateTaskSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    taskId: objectIdSchema,
  }),
  body: z.object({
    title: z
      .string()
      .trim()
      .min(2, "Task title must be at least 2 characters")
      .max(150, "Task title cannot exceed 150 characters")
      .optional(),
    description: z.string().trim().max(2000).optional(),
    assignedTo: objectIdSchema.optional(),
    status: z
      .enum(AvailableTaskStatus, {
        errorMap: () => ({
          message: `Status must be one of: ${AvailableTaskStatus.join(", ")}`,
        }),
      })
      .optional(),
  }),
});

export const createSubTaskSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    taskId: objectIdSchema,
  }),
  body: z.object({
    title: z
      .string({ required_error: "Subtask title is required" })
      .trim()
      .min(1, "Subtask title is required")
      .max(150, "Subtask title cannot exceed 150 characters"),
  }),
});

export const updateSubTaskSchema = z.object({
  params: z.object({
    projectId: objectIdSchema,
    subTaskId: objectIdSchema,
  }),
  body: z.object({
    title: z
      .string()
      .trim()
      .min(1, "Subtask title cannot be empty")
      .max(150, "Subtask title cannot exceed 150 characters")
      .optional(),
    isCompleted: z
      .boolean({ invalid_type_error: "isCompleted must be a boolean" })
      .optional(),
  }),
});