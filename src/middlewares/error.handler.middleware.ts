import type { NextFunction, Request, Response } from "express";

export const errorHandlerMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const formattedError = {
    message: err.message || "Internal server error",
    code: err.code || 500,
  };
  res.jsonError(formattedError.message, formattedError.code);
};
