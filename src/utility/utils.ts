import "dotenv/config";

export const getEnvVariable = (variableName: string) => {
  const value = process.env[variableName];
  if (!value) {
    throw new Error(`Environment variable ${variableName} is not set`);
  }
  return value;
};

export const extractToken = (authorization: string): string | null => {
  if (!authorization) {
    return null;
  }
  const parts = authorization.trim().split(/\s+/); // Split on any whitespace
  if (parts.length !== 2) {
    return null;
  }
  const [prefix, token] = parts;
  if (prefix !== "Bearer") {
    return null;
  }
  // Remove all whitespace including newlines, tabs, etc.
  const trimmedToken = token?.replace(/\s+/g, "").trim() ?? null;

  if (!trimmedToken || trimmedToken.length === 0) {
    return null;
  }

  // Validate JWT format: should have 3 parts separated by dots
  if (trimmedToken.split(".").length !== 3) {
    return null;
  }

  return trimmedToken;
};
