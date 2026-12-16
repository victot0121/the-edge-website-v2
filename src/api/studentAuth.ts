import { API_ENDPOINTS, apiRequest } from "./client";

export interface StudentSignupInput {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface EmailCodeInput {
  email: string;
  code: string;
}

export interface EmailInput {
  email: string;
  redirectTo?: string;
}

export interface PasswordResetInput {
  email: string;
  code: string;
  password: string;
  confirmPassword: string;
}

export type ApiRecord = Record<string, unknown>;

function readRecord(value: unknown): ApiRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function readAccessToken(response: ApiRecord): string | null {
  const data = readRecord(response.data);
  const session = readRecord(response.session) ?? readRecord(data?.session);
  const token =
    response.access_token ??
    data?.access_token ??
    session?.access_token;
  return typeof token === "string" && token.length > 0 ? token : null;
}

export function signUpStudent(input: StudentSignupInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.student.signup, {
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

export function loginStudent(input: LoginInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.student.login, {
    method: "POST",
    body: { email: input.email, password: input.password },
  });
}

export function verifyStudentEmail(input: EmailCodeInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.student.verifyEmail, {
    method: "POST",
    body: { email: input.email, code: input.code },
  });
}

export function resendStudentVerification(
  input: EmailInput,
): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.student.resendVerification, {
    method: "POST",
    body: { email: input.email, redirectTo: input.redirectTo },
  });
}

export function requestPasswordReset(input: EmailInput): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.student.forgotPassword, {
    method: "POST",
    body: { email: input.email, redirectTo: input.redirectTo },
  });
}

export function verifyStudentPasswordReset(
  input: EmailCodeInput,
): Promise<ApiRecord> {
  return apiRequest<ApiRecord>(
    API_ENDPOINTS.auth.student.verifyPasswordReset,
    {
      method: "POST",
      body: { email: input.email, code: input.code },
    },
  );
}

export async function resetStudentPassword(
  input: PasswordResetInput,
): Promise<ApiRecord> {
  const recovery = await verifyStudentPasswordReset({
    email: input.email,
    code: input.code,
  });
  const accessToken = readAccessToken(recovery);
  if (!accessToken) {
    throw new Error(
      "Password reset verification did not return a recovery access token.",
    );
  }

  return apiRequest<ApiRecord>(API_ENDPOINTS.auth.student.resetPassword, {
    method: "POST",
    token: accessToken,
    body: {
      password: input.password,
      confirmPassword: input.confirmPassword,
    },
  });
}
