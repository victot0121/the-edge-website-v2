import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentAuth } from "../useStudentAuth";

import { BrandPanel } from "../../components/ui/BrandPanel";
import { InputField } from "../../components/ui/InputField";
import {
  isValidEmailAddress,
  isValidFullName,
  isValidPhoneNumber,
} from "../../utils/signupValidation";
import { getSafeErrorMessage } from "../../api/safeErrorMessage";

import styles from "./ProfileSetup.module.css";

interface ProfileFormData {
  fullName: string;
  phone: string;
  email: string;
  profileImage: File | null;
}

const INITIAL_FORM: ProfileFormData = {
  fullName: "",
  phone: "",
  email: "",
  profileImage: null,
};

const TOTAL_STEPS = 6;


const ProfileSetup = () => {
    const navigate = useNavigate();
    const logout = useStudentAuth((state) => state.logout);
    const loadCurrentUser = useStudentAuth((state) => state.loadCurrentUser);
    const accessToken = useStudentAuth((state) => state.accessToken);
    const isLoading = useStudentAuth((state) => state.isLoading);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState<ProfileFormData>(INITIAL_FORM);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [error, setError] = useState("");

  const currentStep = 1;

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    if (!accessToken) return;

    loadCurrentUser().catch((requestError: unknown) => {
      setError(
        getSafeErrorMessage(
          requestError,
          "We couldn't load your account details. Please try again.",
        ),
      );
    });
  }, [accessToken, loadCurrentUser]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

   /*
   * -----------------------------------------------
   * PROFILE IMAGE
   * -----------------------------------------------
   */

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    /*
     * Validate file type
     */
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    /*
     * Validate file size
     * Maximum: 5MB
     */
    if (file.size === 0 || file.size > 5 * 1024 * 1024) {
      setError(
        "Choose an image larger than 0 bytes and no larger than 5MB."
      );
      event.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setPreviewUrl(imageUrl);

    setFormData((current) => ({
      ...current,
      profileImage: file,
    }));

    setError("");
  };

  /*
   * -----------------------------------------------
   * OPEN FILE SELECTOR
   * -----------------------------------------------
   */

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  /*
   * -----------------------------------------------
   * SKIP
   * -----------------------------------------------
   */

  const handleSkip = () => { 
    navigate("/profile/setup/step-2");
};

  const handleLogout = async () => {
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch (requestError) {
      setError(
        getSafeErrorMessage(
          requestError,
          "We couldn't log you out. Please try again.",
        ),
      );
    }
  };

  /*
   * -----------------------------------------------
   * CONTINUE
   * -----------------------------------------------
   */

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!isValidFullName(formData.fullName)) {
      setError("Enter a valid full name using letters and normal name separators.");
      return;
    }

    if (!isValidPhoneNumber(formData.phone.trim())) {
      setError("Enter a complete, valid phone number including its country code.");
      return;
    }

    if (!isValidEmailAddress(formData.email)) {
      setError("Enter a valid email address.");
      return;
    }

    console.log("Profile data:", formData);

    /*
     * Later:
     *
     * await saveProfile(formData);
     *
     * Then:
     *
     * navigate("/profile/setup/step-2");
     */

    navigate("/profile/setup/step-2");
  };


  return (
    <main className={styles.page}>
      {/* Left Brand Panel */}
      <BrandPanel />

      {/* Right Profile Panel */}
      <section className={styles.formPanel}>
        <form
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
        >
          {/* =====================================
              STEP HEADER
          ====================================== */}

          <div className={styles.stepHeader}>
            <span>
              Step {currentStep} of {TOTAL_STEPS} - Profile
            </span>

            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={handleSkip}
                disabled={isLoading}
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoading}
              >
                {isLoading ? "Logging out..." : "Log out"}
              </button>
            </div>
          </div>

          {/* =====================================
              PROGRESS
          ====================================== */}

          <div
            className={styles.progress}
            aria-label={`Step ${currentStep} of ${TOTAL_STEPS}`}
          >
            {Array.from({
              length: TOTAL_STEPS,
            }).map((_, index) => (
              <span
                key={index}
                className={
                  index < currentStep
                    ? styles.progressActive
                    : styles.progressItem
                }
              />
            ))}
          </div>

          {/* =====================================
              PROFILE IMAGE
          ====================================== */}

          <div className={styles.profileSection}>
            <h1>Profile picture(optional)</h1>

            <div className={styles.uploadRow}>
              <button
                type="button"
                className={styles.avatar}
                onClick={handleUploadClick}
                disabled={isLoading}
                aria-label="Upload profile picture"
              >
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Profile preview"
                  />
                ) : (
                  <span className={styles.avatarIcon}>
                    <span />
                  </span>
                )}
              </button>

              <button
                type="button"
                className={styles.uploadButton}
                onClick={handleUploadClick}
                disabled={isLoading}
              >
                Upload photo
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                disabled={isLoading}
                hidden
              />
            </div>
          </div>

          {/* =====================================
              FORM FIELDS
          ====================================== */}

          <div className={styles.twoColumn}>
            <InputField
              id="profile-full-name"
              name="fullName"
              label="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <InputField
              id="profile-phone"
              name="phone"
              label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <InputField
            id="profile-email"
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Continue */}
          <button
            type="submit"
            className={styles.continueButton}
            disabled={isLoading}
          >
            Continue
          </button>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default ProfileSetup