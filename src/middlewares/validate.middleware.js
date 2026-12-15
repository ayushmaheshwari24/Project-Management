import { ZodError } from "zod";
import { ApiError } from "../utils/api-error.js";

export const validate = (schema) => (req, _res, next) => {
  try {
    const parsed = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (parsed.body !== undefined) {
      req.body = parsed.body;
    }
    if (parsed.params !== undefined) {
      Object.assign(req.params, parsed.params);
    }
    if (parsed.query !== undefined) {
      Object.assign(req.query, parsed.query);
    }

    return next();
  } catch (error) {
    if (error instanceof ZodError) {
      const formattedErrors = error.issues.map((issue) => ({
        field: issue.path.slice(1).join(".") || issue.path.join("."),
        message: issue.message,
      }));

      return next(new ApiError(422, "Validation failed", formattedErrors));
    }

    return next(error);
  }
};