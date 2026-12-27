import fs from "fs";
import { ZodError } from "zod";
import { ApiError } from "../utils/api-error.js";

const cleanupUploadedFiles = (req) => {
  const filesToDelete = [];

  if (req.file?.path) {
    filesToDelete.push(req.file.path);
  }

  if (Array.isArray(req.files)) {
    for (const file of req.files) {
      if (file?.path) filesToDelete.push(file.path);
    }
  } else if (req.files && typeof req.files === "object") {
    for (const fieldFiles of Object.values(req.files)) {
      if (Array.isArray(fieldFiles)) {
        for (const file of fieldFiles) {
          if (file?.path) filesToDelete.push(file.path);
        }
      }
    }
  }

  for (const filePath of filesToDelete) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch {
      // Ignore cleanup errors so original validation error still reaches client
    }
  }
};

export const validate = (schema) => (req, _res, next) => {
  try {
    const parsed = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (parsed.body) {
      req.body = parsed.body;
    }

    if (parsed.params) {
      Object.assign(req.params, parsed.params);
    }

    if (parsed.query) {
      Object.assign(req.query, parsed.query);
    }

    return next();
  } catch (error) {
    if (error instanceof ZodError) {
      cleanupUploadedFiles(req);

      const formattedErrors = error.issues.map((issue) => ({
        field: issue.path.slice(1).join("."),
        message: issue.message,
      }));

      return next(new ApiError(422, "Validation failed", formattedErrors));
    }

    return next(error);
  }
};