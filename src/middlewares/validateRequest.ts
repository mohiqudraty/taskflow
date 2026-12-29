import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { sendResponse } from "../utils/sendresponse";

export const validateRequest = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      sendResponse(res, {
        statusCode: 400,
        success: false,
        message: result.error.issues[0]?.message ?? "validation failed",
        error: z.flattenError(result.error),
      });
      return;
    }
    req.body = result.data;
    next();
  };
};
