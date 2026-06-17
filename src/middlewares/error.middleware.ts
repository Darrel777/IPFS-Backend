import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  error: Error,
  _: Request,
  res: Response,
  __: NextFunction
) {
  console.error(error);

  res.status(400).json({
    success: false,
    message: error.message || "Internal server error",
  });
}