import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { BrandPanel } from "../../components/ui/BrandPanel";
import styles from "./AvailabilitySetup.module.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const TIME_OPTIONS = [
  "Morning (8–12)",
  "Afternoon (12–3)",
  "Evening (3–6)", 
  "Night (6–9)",
] as const;

type Day = (typeof DAYS)[number];
type TimeOption = (typeof TIME_OPTIONS)[number];

const AvailabilitySetup = () => {
  const navigate = useNavigate();

  const [selectedDays, setSelectedDays] = useState<Day[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<TimeOption[]>([]);
  const [error, setError] = useState("");

  const currentStep = 5;
  const totalSteps = 6;

  /* ========================================
     SELECT / UNSELECT DAY
  ======================================== */

  const handleDaySelect = (day: Day) => {
    setError("");
    setSelectedDays((current) => {
      if (current.includes(day)) {
        return current.filter((item) => item !== day);
      }

      return [...current, day];
    });
  };

  /* ========================================
     SELECT / UNSELECT TIME
  ======================================== */

  const handleTimeSelect = (time: TimeOption) => {
    setError("");
    setSelectedTimes((current) => {
      if (current.includes(time)) {
        return current.filter((item) => item !== time);
      }

      return [...current, time];
    });
  };

  /* ========================================
     BACK
  ======================================== */

  const handleBack = () => {
    navigate("/profile/setup/step-4");
  };

  /* ========================================
     CONTINUE
  ======================================== */

  const handleContinue = () => {
    if (selectedDays.length === 0 && selectedTimes.length === 0) {
      setError("Select at least one day and one time, or skip this step.");
      return;
    }
    if (selectedDays.length === 0) {
      setError("Select at least one available day.");
      return;
    }
    if (selectedTimes.length === 0) {
      setError("Select at least one available time.");
      return;
    }

    setError("");
    navigate("/find-tutors");
  };

  /* ========================================
     SKIP
  ======================================== */

  const handleSkip = () => {
    navigate("/find-tutors");
  };

  return (
    <main className={styles.page}>
      {/* LEFT BRAND PANEL */}
      <BrandPanel />

      {/* RIGHT PANEL */}
      <section className={styles.formPanel}>
        <div className={styles.content}>
          {/* ========================================
              TOP SECTION
          ======================================== */}

          <div className={styles.topSection}>
            <div>
              <p className={styles.stepText}>
                Step {currentStep} of {totalSteps} - Availability
              </p>

              <div className={styles.progressBar}>
                {Array.from({ length: totalSteps }).map((_, index) => (
                  <span
                    key={index}
                    className={`${styles.progressSegment} ${
                      index < currentStep ? styles.activeSegment : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className={styles.skipButton}
              onClick={handleSkip}
            >
              Skip for now
            </button>
          </div>

          {/* ========================================
              HEADING
          ======================================== */}

          <div className={styles.headingSection}>
            <h1>Where are you available?</h1>

            <p>Tell us when you&apos;re generally available for sessions.</p>
          </div>

          {/* ========================================
              DAYS
          ======================================== */}

          <div className={styles.section}>
            <p className={styles.sectionLabel}>DAYS</p>

            <div className={styles.days}>
              {DAYS.map((day) => {
                const isSelected = selectedDays.includes(day);

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleDaySelect(day)}
                    className={`${styles.dayButton} ${
                      isSelected ? styles.selected : ""
                    }`}
                    aria-pressed={isSelected}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ========================================
              TIMES
          ======================================== */}

          <div className={styles.section}>
            <p className={styles.sectionLabel}>TIMES</p>

            <div className={styles.times}>
              {TIME_OPTIONS.map((time) => {
                const isSelected = selectedTimes.includes(time);

                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleTimeSelect(time)}
                    className={`${styles.timeButton} ${
                      isSelected ? styles.selected : ""
                    }`}
                    aria-pressed={isSelected}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ========================================
              ACTION BUTTONS
          ======================================== */}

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

export default AvailabilitySetup;
