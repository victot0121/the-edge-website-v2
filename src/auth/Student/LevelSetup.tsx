import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { BrandPanel } from "../../components/ui/BrandPanel";

import styles from "./LevelSetup.module.css";

const LEVEL_OPTIONS = ["Beginner", "Intermediate", "Advanced"] as const;

type Level = (typeof LEVEL_OPTIONS)[number];

const LevelSetup = () => {
  const navigate = useNavigate();

  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [error, setError] = useState("");

  const currentStep = 3;
  const totalSteps = 6;

  const handleLevelSelect = (level: Level) => {
    setSelectedLevel(level);
    setError("");
  };

  const handleBack = () => {
    navigate("/profile/setup/step-2");
  };

  const handleSkip = () => {
    navigate("/profile/setup/step-4");
  };

  const handleContinue = () => {
    if (!selectedLevel) {
      setError("Select your current level to continue, or skip this step.");
      return;
    }

    setError("");
    console.log("Selected level:", selectedLevel);

    // Later:
    // await saveLevel(selectedLevel);

    navigate("/profile/setup/step-4");
  };

  return (
    <main className={styles.page}>
      {/* ======================================
          BRAND PANEL
      ======================================= */}

      <BrandPanel />

       {/* ======================================
          LEVEL PANEL
      ======================================= */}

      <section className={styles.formPanel}>
        <div className={styles.content}>

          {/* ====================================
              STEP HEADER
          ==================================== */}

          <div className={styles.stepHeader}>
            <span>
              Step {currentStep} of {totalSteps} - Level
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
              What is your current level?
            </h1>

            <p>
              This helps us match you with the right tutor.
            </p>
          </header>

          {/* ====================================
              LEVEL OPTIONS
          ==================================== */}

          <div className={styles.levels}>
            {LEVEL_OPTIONS.map((level) => {
              const isSelected =
                selectedLevel === level;

              return (
                <button
                  key={level}
                  type="button"
                  className={`${styles.level} ${
                    isSelected
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() =>
                    handleLevelSelect(level)
                  }
                  aria-pressed={isSelected}
                >
                  {level}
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

export default LevelSetup;
