import { ApiRequestError } from "./client";

export function getSafeErrorMessage(
  error: unknown,
  fallbackMessage: string,
): string {
  if (error instanceof ApiRequestError && error.status === 429) {
    return "Too many attempts. Please wait and try again.";
  }

  return fallbackMessage;
}
