import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  loginTutor,
  resendTutorVerification,
  signUpTutor,
  verifyTutorEmail,
} from "../api/tutorAuth";
import type {
  EmailCodeInput,
  EmailInput,
  LoginInput,
} from "../api/studentAuth";
import type { TutorSignupInput } from "../api/tutorAuth";
import type { ApiRecord } from "../api/studentAuth";

interface TutorAuthState {
  pendingVerificationEmail: string | null;
  accessToken: string | null;
  isLoading: boolean;
  signUp: (input: TutorSignupInput) => Promise<void>;
  login: (input: LoginInput) => Promise<void>;
  verifyEmail: (input: EmailCodeInput) => Promise<void>;
  resendVerification: (input: EmailInput) => Promise<void>;
}

function readRecord(value: unknown): ApiRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function readAccessToken(response: ApiRecord): string | null {
  const data = readRecord(response.data);
  const session =
    readRecord(response.session) ?? readRecord(data?.session);
  const token =
    response.access_token ??
    response.accessToken ??
    data?.access_token ??
    data?.accessToken ??
    session?.access_token ??
    session?.accessToken;
  return typeof token === "string" && token.length > 0 ? token : null;
}

export const useTutorAuth = create<TutorAuthState>()(
  persist(
    (set, get) => ({
      pendingVerificationEmail: null,
      accessToken: null,
      isLoading: false,

      signUp: async (input) => {
        if (get().isLoading) {
          throw new Error("Another request is already running.");
        }
        set({ isLoading: true });
        try {
          await signUpTutor(input);
          set({ pendingVerificationEmail: input.email });
        } finally {
          set({ isLoading: false });
        }
      },

      login: async (input) => {
        if (get().isLoading) {
          throw new Error("Another request is already running.");
        }
        set({ isLoading: true });
        try {
          const response = await loginTutor(input);
          const accessToken = readAccessToken(response);
          if (!accessToken) {
            throw new Error("Tutor login did not return an access token.");
          }
          set({ accessToken });
        } finally {
          set({ isLoading: false });
        }
      },

      verifyEmail: async (input) => {
        if (get().isLoading) {
          throw new Error("Another request is already running.");
        }
        set({ isLoading: true });
        try {
          await verifyTutorEmail(input);
          set({ pendingVerificationEmail: null });
        } finally {
          set({ isLoading: false });
        }
      },

      resendVerification: async (input) => {
        if (get().isLoading) {
          throw new Error("Another request is already running.");
        }
        set({ isLoading: true });
        try {
          await resendTutorVerification(input);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "the-edge-tutor-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        pendingVerificationEmail: state.pendingVerificationEmail,
        accessToken: state.accessToken,
      }),
    },
  ),
);
