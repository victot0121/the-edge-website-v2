import { useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { BrandPanel } from "../../components/ui/BrandPanel";
import { InputField } from "../../components/ui/InputField";
import { useStudentAuth } from "../useStudentAuth";
import styles from "./Login.module.css";
import {
  isValidEmailAddress,
  isValidPassword,
} from "../../utils/signupValidation";
import { getSafeErrorMessage } from "../../api/safeErrorMessage";

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const forgotPassword = useStudentAuth((state) => state.forgotPassword);
  const isLoading = useStudentAuth((state) => state.isLoading);
  const submitting = useRef(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || isLoading) return;

    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmailAddress(normalizedEmail)) {
      setError("Enter the valid email address for your account.");
      return;
    }

    submitting.current = true;
    setError("");
    try {
      await forgotPassword({ email: normalizedEmail });
      setSent(true);
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "We couldn't send reset instructions. Please try again.",
        ),
      );
    } finally {
      submitting.current = false;
    }
  };

  return (
    <main className={styles.page}>
      <BrandPanel />
      <section className={styles.formPanel}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <header className={styles.header}>
            <h1>Reset your password</h1>
            <p>We&apos;ll send reset instructions to your email.</p>
          </header>

          {!sent ? (
            <>
              <InputField
                id="forgot-email"
                name="email"
                type="email"
                label="Email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                disabled={isLoading}
                required
              />
              <button
                type="submit"
                className={styles.loginButton}
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Send reset instructions"}
              </button>
              {error && (
                <p className={styles.formError} role="alert">
                  {error}
                </p>
              )}
            </>
          ) : (
            <>
              <p className={styles.formMessage} role="status">
                If an account matches that email, reset instructions have been
                sent. Follow the link in the email to finish changing your
                password.
              </p>
              <button
                type="button"
                className={styles.loginButton}
                onClick={() => navigate("/login")}
              >
                Back to login
              </button>
            </>
          )}
        </form>
      </section>
    </main>
  );
}

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const hashParams = new URLSearchParams(
    window.location.hash.replace(/^#/, ""),
  );
  const resetPassword = useStudentAuth((state) => state.resetPassword);
  const isLoading = useStudentAuth((state) => state.isLoading);
  const submitting = useRef(false);
  const [email, setEmail] = useState(
    searchParams.get("email") ?? hashParams.get("email") ?? "",
  );
  const [code, setCode] = useState(
    searchParams.get("code") ??
      hashParams.get("code") ??
      "",
  );
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || isLoading) return;

    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmailAddress(normalizedEmail)) {
      setError("Enter the email address for your account.");
      return;
    }
    if (!/^\d{6}$/.test(code.trim())) {
      setError("Enter the six-digit reset code from your email.");
      return;
    }
    if (!isValidPassword(password)) {
      setError(
        "Your new password must be 8–128 characters and include a letter and a number.",
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    submitting.current = true;
    setError("");
    try {
      await resetPassword({
        email: normalizedEmail,
        code: code.trim(),
        password,
        confirmPassword,
      });
      navigate("/login", {
        state: { message: "Your password was reset. Please log in." },
      });
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "We couldn't reset your password. Check the code and try again.",
        ),
      );
    } finally {
      submitting.current = false;
    }
  };

  return (
    <main className={styles.page}>
      <BrandPanel />
      <section className={styles.formPanel}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <header className={styles.header}>
            <h1>Choose a new password</h1>
            <p>Use the email and reset code from your reset email.</p>
          </header>
          <InputField
            id="reset-email"
            name="email"
            type="email"
            label="Email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            disabled={isLoading}
            required
          />
          <InputField
            id="reset-code"
            name="code"
            label="Reset code"
            value={code}
            onChange={(event) => {
              setCode(event.target.value.replace(/\D/g, "").slice(0, 6));
              setError("");
            }}
            disabled={isLoading}
            required
          />
          <InputField
            id="reset-password"
            name="password"
            type="password"
            label="New password (at least 8 characters)"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            disabled={isLoading}
            required
          />
          <InputField
            id="reset-confirm-password"
            name="confirmPassword"
            type="password"
            label="Confirm new password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              setError("");
            }}
            disabled={isLoading}
            required
          />
          <button
            type="submit"
            className={styles.loginButton}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Set new password"}
          </button>
          {error && (
            <p className={styles.formError} role="alert">
              {error}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
