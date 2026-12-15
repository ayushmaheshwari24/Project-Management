import { z } from "zod";

export const objectIdSchema = z
  .string({ required_error: "ID is required" })
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId format");