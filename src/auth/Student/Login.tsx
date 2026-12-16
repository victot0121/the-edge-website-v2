import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";

import { BrandPanel } from "../../components/ui/BrandPanel";
import { InputField } from "../../components/ui/InputField";
import { useStudentAuth } from "../useStudentAuth";
import { isValidEmailAddress } from "../../utils/signupValidation";
import { getSafeErrorMessage } from "../../api/safeErrorMessage";

import styles from "./Login.module.css";

interface LoginFormData {
  email: string;
  password: string;
}

const INITIAL_FORM: LoginFormData = {
  email: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState<LoginFormData>(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const login = useStudentAuth((state) => state.login);
  const isLoading = useStudentAuth((state) => state.isLoading);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || isLoading) return;

    const email = formData.email.trim().toLowerCase();
    if (!isValidEmailAddress(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!formData.password.trim()) {
      setError("Enter your password.");
      return;
    }

    submitting.current = true;
    setError("");
    try {
      await login({ email, password: formData.password });
      navigate("/student/dashboard", { replace: true });
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "Unable to log in. Check your details and try again.",
        ),
      );
    } finally {
      submitting.current = false;
    }
  };

  const handleSignUp = () => {
    navigate("/role");
  };

  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };

  return (
    <main className={styles.page}>
      {/* Left Brand Panel */}
      <BrandPanel />
      {/* Right Login Panel */}
      <section className={styles.formPanel}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {/* Header */}
          <header className={styles.header}>
            <h1>Hi, Welcome Back</h1>

            <p>Login to continue</p>
          </header>

          {(location.state as { message?: string } | null)?.message && (
            <p className={styles.formMessage} role="status">
              {(location.state as { message: string }).message}
            </p>
          )}

          {/* Email */}
          <InputField
            id="login-email"
            name="email"
            type="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
            required
          />

          {/* Password */}
          <div className={styles.passwordField}>
            <InputField
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              label="Password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
              required
            />

            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <IoIosEye /> : <IoIosEyeOff />}
            </button>
          </div>

          {/* Forgot Password */}
          <div className={styles.forgotPassword}>
            <span>Forgot Password?</span>

            <button type="button" onClick={handleForgotPassword}>
              Reset
            </button>
          </div>

          {/* Login */}
          <button
            type="submit"
            className={styles.loginButton}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </button>
          {error && (
            <p className={styles.formError} role="alert">
              {error}
            </p>
          )}

          {/* Signup */}
          <p className={styles.signupText}>
            Don't have an account?{" "}
            <button type="button" onClick={handleSignUp}>
              Sign Up
            </button>
          </p>
        </form>
      </section>
    </main>
  );
};

export default Login;
