import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { RestaurantPayload } from "../dto";
import { getEnvVariable } from "./utils";

export const generateSalt = async () => {
  return bcrypt.genSalt();
};

export const hashPassword = async (password: string, salt: string) => {
  return bcrypt.hash(password, salt);
};

export const isValidPassword = async (
  enteredPassword: string,
  savedPassword: string,
  salt: string
) => {
  return (await hashPassword(enteredPassword, salt)) === savedPassword;
};

export const generateSignature = (payload: RestaurantPayload): string => {
  const secret = getEnvVariable("JWT_SECRET");
  return jwt.sign(payload, secret, {
    expiresIn: "1d",
  });
};
