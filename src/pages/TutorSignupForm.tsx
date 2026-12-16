import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { InputField } from "../components/ui/InputField";
import styles from "./SignupForm.module.css";
import { FcGoogle } from "react-icons/fc";
import { IoIosEyeOff } from "react-icons/io";
import { IoIosEye } from "react-icons/io";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { validateSignupForm, type SignupFormData } from "../utils/signupValidation";
import { useTutorAuth } from "../auth/useTutorAuth";
import { getTutorGoogleUrl } from "../api/tutorAuth";
import { getSafeErrorMessage } from "../api/safeErrorMessage";


const INITIAL_FORM: SignupFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const TutorSignupForm = () => {
  const [formData, setFormData] = useState<SignupFormData>(INITIAL_FORM);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const submitting = useRef(false);
  const navigate = useNavigate();
  const signUp = useTutorAuth((state) => state.signUp);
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

    const validationError = validateSignupForm(formData, agreeToTerms);
    if (validationError) {
      setError(validationError);
      return;
    }

    submitting.current = true;
    setError("");
    try {
      await signUp({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        phoneNumber: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        termsAccepted: agreeToTerms,
      });
      navigate("/Tutorverify");
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "We couldn't create your account. Please try again.",
        ),
      );
    } finally {
      submitting.current = false;
    }
  };

  const handleGoogleSignup = async () => {
    if (isGoogleLoading || isLoading) return;
    setError("");
    setIsGoogleLoading(true);
    try {
      const redirectTo = new URL("/Tutorlogin", window.location.origin).toString();
      const url = await getTutorGoogleUrl(redirectTo);
      window.location.assign(url);
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "Google sign-up couldn't start. Please try again.",
        ),
      );
      setIsGoogleLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <header className={styles.header}>
        <h1>Create an Account</h1>
        <p  >Please enter your details to get started</p>
      </header>

      {/* First + Last Name */}
      <div className={styles.twoColumn}>
        <InputField
          id="firstName"
          name="firstName"
          label="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <InputField
          id="lastName"
          name="lastName"
          label="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
      </div>

      {/* Email */}
      <InputField
        id="email"
        name="email"
        type="email"
        label="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      {/* Phone */}
      <div className={styles.field}>
        <label htmlFor="phone">Phone Number</label>

        <PhoneInput
          international
          defaultCountry="NG"
          value={formData.phone}
          onChange={(value) =>
            {
              setFormData((current) => ({
                ...current,
                phone: value ?? "",
              }));
              setError("");
            }
          }
          className={styles.phoneInput}
          placeholder="801 234 5678"
          id="phone"
          aria-label="Phone number"
          aria-invalid={error.startsWith("Enter a complete, valid phone number")}
        />
      </div>
      

      {/* Password fields */}
      <div className={styles.twoColumn}>
        <div className={styles.passwordField}>
          <InputField
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            value={formData.password}
            onChange={handleChange}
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

        <div className={styles.passwordField}>
          <InputField
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button
            type="button"
            className={styles.passwordToggle}
            onClick={() => setShowConfirmPassword((current) => !current)}
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
          >
            {showConfirmPassword ? <IoIosEye /> : <IoIosEyeOff />}
          </button>
        </div>
      </div>

      {/* Terms */}
      <label className={styles.terms}>
        <input
          type="checkbox"
          checked={agreeToTerms}
          onChange={(event) => {
            setAgreeToTerms(event.target.checked);
            setError("");
          }}
        />

        <span>I agree to the Terms of Service & Privacy Policy</span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        className={styles.submitButton}
        disabled={isLoading || isGoogleLoading}
      >
        {isLoading ? "Creating account..." : "Sign Up"}
      </button>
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
        onClick={handleGoogleSignup}
        disabled={isLoading || isGoogleLoading}
      >
        <span className={styles.googleIcon}>
          <FcGoogle />
        </span>

        <span>{isGoogleLoading ? "Connecting..." : "Sign up with Google"}</span>
      </button>
    </form>
  );
};

export default TutorSignupForm;
