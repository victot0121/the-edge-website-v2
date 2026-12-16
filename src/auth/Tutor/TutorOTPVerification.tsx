import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { isValidEmailAddress } from "../../utils/signupValidation";
import { useTutorAuth } from "../useTutorAuth";
import { getSafeErrorMessage } from "../../api/safeErrorMessage";
import styles from "./OTPVerification.module.css";

const OTP_LENGTH = 6;
type OTPInput = HTMLInputElement | null;
const RESEND_COOLDOWN = 30;


const TutorOTPVerification = () => {
      const navigate = useNavigate();
      const pendingVerificationEmail = useTutorAuth(
        (state) => state.pendingVerificationEmail,
      );
      const isLoading = useTutorAuth((state) => state.isLoading);
      const verifyEmail = useTutorAuth((state) => state.verifyEmail);
      const resendVerification = useTutorAuth(
        (state) => state.resendVerification,
      );
      const [digits, setDigits] = useState<string[]>(
        Array(OTP_LENGTH).fill("")
      );
    
      const [error, setError] = useState("");
      const [resendCooldown, setResendCooldown] = useState(0);
    
      const inputRefs = useRef<OTPInput[]>([]);
    
      const code = digits.join("");
      const isComplete = code.length === OTP_LENGTH;

      useEffect(() => {
        if (resendCooldown <= 0) return;
        const timer = window.setTimeout(
          () => setResendCooldown((current) => Math.max(0, current - 1)),
          1000,
        );
        return () => window.clearTimeout(timer);
      }, [resendCooldown]);
    
      /*
       * --------------------------------------------------
       * CHANGE OTP DIGIT
       * --------------------------------------------------
       */
    
      const handleChange = (
        index: number,
        value: string
      ) => {
        // Only allow one numeric character
        if (!/^\d?$/.test(value)) {
          return;
        }
    
        setError("");
    
        const nextDigits = [...digits];
        nextDigits[index] = value;
    
        setDigits(nextDigits);
    
        // Automatically move to next input
        if (
          value &&
          index < OTP_LENGTH - 1
        ) {
          inputRefs.current[index + 1]?.focus();
        }
      };
    
      /*
       * --------------------------------------------------
       * KEYBOARD NAVIGATION
       * --------------------------------------------------
       */
    
      const handleKeyDown = (
        index: number,
        event: React.KeyboardEvent<HTMLInputElement>
      ) => {
        if (event.key === "Backspace") {
          /*
           * If current input contains a value,
           * clear it first.
           */
          if (digits[index]) {
            return;
          }
    
          /*
           * If current input is empty,
           * move to previous input.
           */
          if (index > 0) {
            const nextDigits = [...digits];
    
            nextDigits[index - 1] = "";
    
            setDigits(nextDigits);
    
            inputRefs.current[index - 1]?.focus();
          }
        }
    
        /*
         * Allow left arrow navigation
         */
        if (
          event.key === "ArrowLeft" &&
          index > 0
        ) {
          inputRefs.current[index - 1]?.focus();
        }
    
        /*
         * Allow right arrow navigation
         */
        if (
          event.key === "ArrowRight" &&
          index < OTP_LENGTH - 1
        ) {
          inputRefs.current[index + 1]?.focus();
        }
      };
    
      /*
       * --------------------------------------------------
       * PASTE OTP
       * --------------------------------------------------
       */
    
      const handlePaste = (
        event: React.ClipboardEvent<HTMLInputElement>
      ) => {
        event.preventDefault();
    
        const rawValue = event.clipboardData.getData("text").trim();
        if (!/^[\d\s-]+$/.test(rawValue)) {
          setError("Paste a code containing only digits.");
          return;
        }

        const pastedValue = rawValue.replace(/[\s-]/g, "");

        if (!pastedValue) {
          setError("Paste a verification code.");
          return;
        }
        if (pastedValue.length > OTP_LENGTH) {
          setError("A verification code must contain exactly 6 digits.");
          return;
        }
    
        const nextDigits = Array(OTP_LENGTH).fill("");
    
        pastedValue
          .split("")
          .forEach((digit, index) => {
            nextDigits[index] = digit;
          });
    
        setDigits(nextDigits);
        setError("");
    
        const nextFocusIndex = Math.min(
          pastedValue.length,
          OTP_LENGTH - 1
        );
    
        inputRefs.current[nextFocusIndex]?.focus();
      };
    
      /*
       * --------------------------------------------------
       * VERIFY OTP
       * --------------------------------------------------
       */
    
      const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
      ) => {
        event.preventDefault();
        if (isLoading) return;
    
        if (!isComplete) {
          setError("Enter all 6 digits.");
          return;
        }
    
        const email = (pendingVerificationEmail ?? "").trim().toLowerCase();
        if (!isValidEmailAddress(email)) {
          setError("Your signup email is missing. Please sign up again.");
          return;
        }

        setError("");
        try {
          await verifyEmail({ email, code });
          navigate("/TutorVerifySucesspage", {
            replace: true,
            state: { verificationComplete: true },
          });
        } catch (requestError) {
          setError(
            getSafeErrorMessage(
              requestError,
              "We couldn't verify that code. Check it and try again.",
            ),
          );
        }
      };
    
      /*
       * --------------------------------------------------
       * RESEND OTP
       * --------------------------------------------------
       */
    
      const handleResend = async () => {
        if (resendCooldown > 0 || isLoading) return;
        const email = (pendingVerificationEmail ?? "").trim().toLowerCase();
        if (!isValidEmailAddress(email)) {
          setError("Your signup email is missing. Please sign up again.");
          return;
        }
        setError("");
        try {
          await resendVerification({ email });
          setDigits(Array(OTP_LENGTH).fill(""));
          setResendCooldown(RESEND_COOLDOWN);
          inputRefs.current[0]?.focus();
        } catch (requestError) {
          setError(
            getSafeErrorMessage(
              requestError,
              "We couldn't resend the code. Please try again.",
            ),
          );
        }
      };


  return (
      <motion.form
      className={styles.container}
      onSubmit={handleSubmit}
      noValidate
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
    >
      {/* Header */}
      <header className={styles.header}>
        <h1>Email Verification</h1>

        <p>
          Enter the 6-digit code sent to{" "}
          {pendingVerificationEmail || "your signup email"}.
        </p>
      </header>

      {/* OTP Inputs */}
      <div
        className={styles.otpGroup}
        role="group"
        aria-label="Email verification code"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] =
                element;
            }}
            className={`${styles.otpInput} ${
              digit ? styles.filled : ""
            }`}
            type="text"
            inputMode="numeric"
            autoComplete={
              index === 0
                ? "one-time-code"
                : "off"
            }
            maxLength={1}
            value={digit}
            disabled={isLoading}
            onChange={(event) =>
              handleChange(
                index,
                event.target.value
              )
            }
            onKeyDown={(event) =>
              handleKeyDown(index, event)
            }
            onPaste={handlePaste}
            aria-label={`Digit ${index + 1}`}
          />
        ))}
      </div>

      {/* Error */}
      {/* Resend */}
      <div className={styles.resend}>
        <span>
          Didn't receive the code?
        </span>

        <button
          type="button"
          onClick={handleResend}
          disabled={isLoading || resendCooldown > 0}
        >
          {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend"}
        </button>
      </div>

      {/* Verify */}
      <button
        type="submit"
        className={styles.verifyButton}
        disabled={!isComplete || isLoading}
      >
        {isLoading ? "Verifying..." : "Verify"}
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </motion.form>
  )
}

export default TutorOTPVerification