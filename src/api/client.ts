

// Always use /api-proxy during local development (npm run dev)
const DEFAULT_API_BASE_URL = import.meta.env.DEV
  ? "/api-proxy"
  : "https://pzlilqvirgfjpyuhxvov.supabase.co/functions/v1";

// Force local dev to use /api-proxy regardless of .env file settings
export const API_BASE_URL = import.meta.env.DEV
  ? "/api-proxy"
  : (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/+$/, "");

function authEndpoints(role: "student" | "tutor") {
  return {
    signup: `/auth/${role}-signup`,
    login: `/auth/${role}-login`,
    google: `/auth/${role}-google`,
    forgotPassword: `/auth/${role}-forgot-password`,
    resendVerification: `/auth/${role}-resend-verification`,
    verifyEmail: `/auth/${role}-verify-email`,
    verifyPasswordReset: `/auth/${role}-verify-password-reset`,
    resetPassword: `/auth/${role}-reset-password`,
  };
}

export const API_ENDPOINTS = {
  auth: {
    student: authEndpoints("student"),
    tutor: authEndpoints("tutor"),
  },
  tutors: "/tutors",
} as const;

export class ApiRequestError extends Error {
  public readonly status: number;

  constructor(
    message: string,
    status: number,
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST";
  body?: unknown;
  token?: string | null;
  signal?: AbortSignal;
};

function getErrorMessage(responseBody: unknown, status: number): string {
  if (typeof responseBody === "string" && responseBody.trim()) {
    return responseBody;
  }
  if (
    responseBody &&
    typeof responseBody === "object" &&
    "message" in responseBody &&
    typeof responseBody.message === "string"
  ) {
    return responseBody.message;
  }
  if (
    responseBody &&
    typeof responseBody === "object" &&
    "error" in responseBody &&
    typeof responseBody.error === "string"
  ) {
    return responseBody.error;
  }
  if (
    responseBody &&
    typeof responseBody === "object" &&
    "error" in responseBody &&
    responseBody.error &&
    typeof responseBody.error === "object" &&
    "message" in responseBody.error &&
    typeof responseBody.error.message === "string"
  ) {
    return responseBody.error.message;
  }
  return `The request failed (HTTP ${status}). Please try again.`;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers({ Accept: "application/json" });

  const apiKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!apiKey) {
    throw new Error(
      "Missing VITE_SUPABASE_ANON_KEY. Configure the Supabase publishable/anon key to use the API.",
    );
  }
  headers.set("apikey", apiKey);

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body:
        options.body === undefined
          ? undefined
          : JSON.stringify(options.body),
      signal: options.signal,
    });
  } catch (error) {
    console.error("API Request Fetch Error:", error);
    throw new Error(
      "Could not reach the server. Check your internet connection and try again.",
      { cause: error },
    );
  }

  const responseText = await response.text();
  let responseBody: unknown;
  if (responseText) {
    try {
      responseBody = JSON.parse(responseText) as unknown;
    } catch {
      responseBody = responseText;
    }
  }
  if (!response.ok) {
    throw new ApiRequestError(
      getErrorMessage(responseBody, response.status),
      response.status,
    );
  }
  return responseBody as T;
}