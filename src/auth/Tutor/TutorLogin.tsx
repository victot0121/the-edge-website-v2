import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";

import { BrandPanel } from "../../components/ui/BrandPanel";
import { InputField } from "../../components/ui/InputField";
import { isValidEmailAddress } from "../../utils/signupValidation";
import { useTutorAuth } from "../useTutorAuth";
import { getTutorGoogleUrl } from "../../api/tutorAuth";
import { getSafeErrorMessage } from "../../api/safeErrorMessage";

import styles from "./TutorLogin.module.css";

interface LoginFormData {
  email: string;
  password: string;
}

const INITIAL_FORM: LoginFormData = {
  email: "",
  password: "",
};

const TutorLogin = () => {
    const navigate = useNavigate();
    
      const [formData, setFormData] = useState<LoginFormData>(INITIAL_FORM);
    
      const [showPassword, setShowPassword] = useState(false);
      const [error, setError] = useState("");
      const [message, setMessage] = useState("");
      const [isGoogleLoading, setIsGoogleLoading] = useState(false);
      const submitting = useRef(false);
      const login = useTutorAuth((state) => state.login);
      const isLoading = useTutorAuth((state) => state.isLoading);
    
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
        setMessage("");
        try {
          await login({ email, password: formData.password });
          setMessage("You are signed in.");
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

  const handleGoogleLogin = async () => {
    if (isGoogleLoading || isLoading) return;
    setError("");
    setMessage("");
    setIsGoogleLoading(true);
    try {
      const redirectTo = new URL("/Tutorlogin", window.location.origin).toString();
      const url = await getTutorGoogleUrl(redirectTo);
      window.location.assign(url);
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "Google sign-in couldn't start. Please try again.",
        ),
      );
      setIsGoogleLoading(false);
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

            <p>Login to continue Tutor</p>
          </header>

          {/* Email */}
          <InputField
            id="login-email"
            name="email"
            type="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading || isGoogleLoading}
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
              disabled={isLoading || isGoogleLoading}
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

            <button type="button" onClick={handleForgotPassword} disabled={isLoading}>
              Reset
            </button>
          </div>

          {/* Login */}
          <button type="submit" className={styles.loginButton} disabled={isLoading || isGoogleLoading}>
            {isLoading ? "Logging in..." : "Log In"}
          </button>
          {message && (
            <p className={styles.formMessage} role="status">
              {message}
            </p>
          )}
          {error && (
            <p className={styles.formError} role="alert">
              {error}
            </p>
          )}

          {/* Divider */}
          <div className={styles.divider}>
            <span />
            <p>or</p>
            <span />
          </div>

          {/* Google */}
          <button
            type="button"
            className={styles.googleButton}
            onClick={handleGoogleLogin}
            disabled={isLoading || isGoogleLoading}
          >
            <FcGoogle />

            <span>{isGoogleLoading ? "Connecting..." : "Login with Google"}</span>
          </button>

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
  )
}

export default TutorLogin