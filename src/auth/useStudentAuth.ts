import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  loginStudent,
  requestPasswordReset,
  resendStudentVerification,
  resetStudentPassword,
  signUpStudent,
  verifyStudentEmail,
} from "../api/studentAuth";
import type {
  ApiRecord,
  EmailCodeInput,
  EmailInput,
  LoginInput,
  PasswordResetInput,
  StudentSignupInput,
} from "../api/studentAuth";

interface StudentAuthState {
  accessToken: string | null;
  user: ApiRecord | null;
  pendingVerificationEmail: string | null;
  isLoading: boolean;
  signUp: (input: StudentSignupInput) => Promise<void>;
  login: (input: LoginInput) => Promise<void>;
  verifyEmail: (input: EmailCodeInput) => Promise<void>;
  resendVerification: (input: EmailInput) => Promise<void>;
  forgotPassword: (input: EmailInput) => Promise<void>;
  resetPassword: (input: PasswordResetInput) => Promise<void>;
  loadCurrentUser: () => Promise<ApiRecord>;
  logout: () => Promise<void>;
}

function readRecord(value: unknown): ApiRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function readAccessToken(response: ApiRecord): string | null {
  const data = readRecord(response.data);
  const session = readRecord(response.session);
  const nestedSession = readRecord(data?.session);
  const token =
    response.access_token ??
    response.accessToken ??
    response.token ??
    data?.access_token ??
    data?.accessToken ??
    data?.token ??
    session?.access_token ??
    session?.accessToken ??
    session?.token ??
    nestedSession?.access_token ??
    nestedSession?.accessToken ??
    nestedSession?.token;

  return typeof token === "string" && token.length > 0 ? token : null;
}

const STUDENT_SESSION_COOKIE = "the_edge_student_session";

function setStudentSessionCookie(): void {
  const secureAttribute =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie =
    `${STUDENT_SESSION_COOKIE}=1; max-age=2592000; path=/; SameSite=Lax${secureAttribute}`;
}

function clearStudentSessionCookie(): void {
  document.cookie =
    `${STUDENT_SESSION_COOKIE}=; max-age=0; path=/; SameSite=Lax`;
}

// This store is the shared backpack for login details: pages can use them without passing props everywhere.
export const useStudentAuthStore = create<StudentAuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      user: null,
      pendingVerificationEmail: null,
      isLoading: false,

      signUp: async (input) => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          await signUpStudent(input);
          set({ pendingVerificationEmail: input.email });
        } finally {
          set({ isLoading: false });
        }
      },

      login: async (input) => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          const response = await loginStudent(input);
          const data = readRecord(response.data);
          const accessToken = readAccessToken(response);
          set({
            accessToken,
            user: readRecord(response.user) ?? readRecord(data?.user),
          });
          if (accessToken) {
            setStudentSessionCookie();
          }
        } finally {
          set({ isLoading: false });
        }
      },

      verifyEmail: async (input) => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          await verifyStudentEmail(input);
          set({ pendingVerificationEmail: null });
        } finally {
          set({ isLoading: false });
        }
      },

      resendVerification: async (input) => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          await resendStudentVerification(input);
        } finally {
          set({ isLoading: false });
        }
      },

      forgotPassword: async (input) => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          await requestPasswordReset(input);
        } finally {
          set({ isLoading: false });
        }
      },

      resetPassword: async (input) => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          await resetStudentPassword(input);
        } finally {
          set({ isLoading: false });
        }
      },

      loadCurrentUser: async () => {
        if (get().isLoading) throw new Error("Another request is already running.");
        set({ isLoading: true });
        try {
          const user = get().user;
          if (!user) {
            throw new Error("No saved student profile is available.");
          }
          return user;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        clearStudentSessionCookie();
        set({
          accessToken: null,
          user: null,
          pendingVerificationEmail: null,
          isLoading: false,
        });
      },
    }),
    {
      name: "the-edge-student-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        user: state.user,
        pendingVerificationEmail: state.pendingVerificationEmail,
      }),
    },
  ),
);

// Reuse this hook in any page that needs the signed-in student's state or actions.
export function useStudentAuth<T>(
  selector: (state: StudentAuthState) => T,
): T {
  return useStudentAuthStore(selector);
}
