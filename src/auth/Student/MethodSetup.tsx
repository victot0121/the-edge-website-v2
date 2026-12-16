import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { BrandPanel } from "../../components/ui/BrandPanel";

import styles from "./MethodSetup.module.css";

const METHOD_OPTIONS = [
  {
    id: "online",
    title: "Online",
    description: "Live sessions via The Edge classroom",
    icon: "💻",
  },
  {
    id: "in-person",
    title: "In-person (Home tutor)",
    description: "Live sessions via The Edge classroom",
    icon: "🏠",
  },
] as const;

type LearningMethod =
  (typeof METHOD_OPTIONS)[number]["id"];

const MethodSetup = () => {
  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] =
    useState<LearningMethod | null>(null);
  const [error, setError] = useState("");

  const currentStep = 4;
  const totalSteps = 6;

  const handleMethodSelect = (
    method: LearningMethod 
  ) => {
    setSelectedMethod(method);
    setError("");
  };

  const handleBack = () => {
    navigate("/profile/setup/step-3");
  };

  const handleSkip = () => {
    navigate("/profile/setup/step-5");
  };

  const handleContinue = () => {
    if (!selectedMethod) {
      setError("Select a learning method to continue, or skip this step.");
      return;
    }

    setError("");
    console.log("Selected learning method:", selectedMethod);

    // Later:
    // await saveLearningMethod(selectedMethod);

    navigate("/profile/setup/step-5");
  };

  return (
    <main className={styles.page}>
      {/* ======================================
          BRAND PANEL
      ======================================= */}

      <BrandPanel />

      {/* ======================================
          METHOD PANEL
      ======================================= */}

      <section className={styles.formPanel}>
        <div className={styles.content}>

          {/* ====================================
              STEP HEADER
          ==================================== */}

          <div className={styles.stepHeader}>
            <span>
              Step {currentStep} of {totalSteps} - Method
            </span>

            <button
              type="button"
              onClick={handleSkip}
            >
              Skip for now
            </button>
          </div>

          {/* ====================================
              PROGRESS
          ==================================== */}

          <div
            className={styles.progress}
            aria-label={`Step ${currentStep} of ${totalSteps}`}
          >
            {Array.from({
              length: totalSteps,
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

          {/* ====================================
              HEADER
          ==================================== */}

          <header className={styles.header}>
            <h1>
              How do you prefer to learn?
            </h1>

            <p>
              You can always change this per-session
              when booking.
            </p>
          </header>

          {/* ====================================
              METHOD OPTIONS
          ==================================== */}

          <div className={styles.methods}>
            {METHOD_OPTIONS.map((method) => {
              const isSelected =
                selectedMethod === method.id;

              return (
                <button
                  key={method.id}
                  type="button"
                  className={`${styles.method} ${
                    isSelected
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() =>
                    handleMethodSelect(method.id)
                  }
                  aria-pressed={isSelected}
                >
                  <span
                    className={styles.icon}
                    aria-hidden="true"
                  >
                    {method.icon}
                  </span>

                  <span className={styles.methodContent}>
                    <span className={styles.title}>
                      {method.title}
                    </span>

                    <span className={styles.description}>
                      {method.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* ====================================
              ACTIONS
          ==================================== */}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.backButton}
              onClick={handleBack}
            >
              <span aria-hidden="true">‹</span>
              Back
            </button>

            <button
              type="button"
              className={styles.continueButton}
              onClick={handleContinue}
            >
              Continue
              <span aria-hidden="true">›</span>
            </button>
          </div>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default MethodSetup;