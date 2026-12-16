import { API_ENDPOINTS, apiRequest } from "./client";
import type {
  ApiRecord,
  EmailCodeInput,
  EmailInput,
  LoginInput,
  StudentSignupInput,
} from "./studentAuth";

export type TutorSignupInput = StudentSignupInput;

function readRecord(value: unknown): ApiRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

export function signUpTutor(input: TutorSignupInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.tutor.signup, {
    method: "POST",
    body: {
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phoneNumber: input.phoneNumber,
      password: input.password,
      confirmPassword: input.confirmPassword,
      termsAccepted: input.termsAccepted,
    },
  });
}

export function loginTutor(input: LoginInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.tutor.login, {
    method: "POST",
    body: { email: input.email, password: input.password },
  });
}

export function verifyTutorEmail(input: EmailCodeInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.tutor.verifyEmail, {
    method: "POST",
    body: { email: input.email, code: input.code },
  });
}

export function resendTutorVerification(
  input: EmailInput,
): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.tutor.resendVerification, {
    method: "POST",
    body: { email: input.email, redirectTo: input.redirectTo },
  });
}

export async function getTutorGoogleUrl(redirectTo: string): Promise<string> {
  const query = new URLSearchParams({ redirectTo });
  const response = await apiRequest<ApiRecord>(
    `${API_ENDPOINTS.auth.tutor.google}?${query.toString()}`,
  );
  const data = readRecord(response.data);
  const url = data?.url;
  if (typeof url !== "string" || !url) {
    throw new Error("The tutor Google sign-in response did not include a URL.");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch (error) {
    throw new Error("The tutor Google sign-in response included an invalid URL.", {
      cause: error,
    });
  }
  if (parsedUrl.protocol !== "https:") {
    throw new Error("The tutor Google sign-in URL must use HTTPS.");
  }

  return parsedUrl.toString();
}
