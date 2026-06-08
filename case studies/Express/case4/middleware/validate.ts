import { z } from "zod";
import { RequestHandler } from "express";

export function validate<T extends z.ZodTypeAny>(schema: T): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        status: "error",
        error: result.error.message,
      });
    }

    req.body = result.data;
    next();
  };
}
