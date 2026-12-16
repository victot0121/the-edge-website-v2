import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BrandPanel } from "../../components/ui/BrandPanel";
import styles from "./GoalsSetup.module.css";

const GOAL_OPTIONS = [
  "Quranic Studies",
  "Arabic Language",
  "Fiqh",
  "Hadith",
  "Seerah",
  "Tajweed",
] as const;

type GoalOption = (typeof GOAL_OPTIONS)[number];

const MAX_GOALS = 3;
const MAX_CUSTOM_GOAL_LENGTH = 60;
const CUSTOM_GOAL_PATTERN =
  /^[\p{L}\p{N}]+(?:[ '\u2019&+/-][\p{L}\p{N}]+)*$/u;

const GoalsSetup = () => {
  const navigate = useNavigate();

  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [customSubject, setCustomSubject] = useState("");
  const [error, setError] = useState("");

  const currentStep = 2;
  const totalSteps = 6;

  /*
   * ==========================================
   * TOGGLE PREDEFINED GOAL
   * ==========================================
   */

  const handleGoalToggle = (goal: GoalOption) => {
    if (!selectedGoals.includes(goal) && selectedGoals.length >= MAX_GOALS) {
      setError("Choose no more than 3 subjects.");
      return;
    }

    setError("");
    setSelectedGoals((current) => {
      // If already selected, remove it
      if (current.includes(goal)) {
        return current.filter((item) => item !== goal);
      }

      // Add goal
      return [...current, goal];
    });
  };

  /*
   * ==========================================
   * CUSTOM SUBJECT CHANGE
   * ==========================================
   */

  const handleCustomSubjectChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCustomSubject(event.target.value);
    setError("");
  };

  /*
   * ==========================================
   * CUSTOM SUBJECT ENTER
   * ==========================================
   */

  const handleCustomSubjectKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();

    const subject = customSubject.trim();

    if (!subject) {
      setError("Enter a subject before adding it.");
      return;
    }
    if (
      [...subject].length > MAX_CUSTOM_GOAL_LENGTH ||
      !CUSTOM_GOAL_PATTERN.test(subject)
    ) {
      setError("Enter a valid subject using letters, numbers, and simple separators (60 characters max).");
      return;
    }

    if (selectedGoals.length >= MAX_GOALS) {
      setError("Choose no more than 3 subjects.");
      return;
    }
    if (selectedGoals.some((item) => item.toLowerCase() === subject.toLowerCase())) {
      setError("That subject is already selected.");
      return;
    }

    setSelectedGoals((current) => [...current, subject]);
    setCustomSubject("");
    setError("");
  };

  /*
   * ==========================================
   * REMOVE CUSTOM SUBJECT
   * ==========================================
   */

  const handleCustomSubjectRemove = (subject: string) => {
    setError("");
    setSelectedGoals((current) =>
      current.filter((item) => item !== subject)
    );
  };

  /*
   * ==========================================
   * SKIP
   * ==========================================
   */

  const handleSkip = () => {
    navigate("/profile/setup/step-3");
  };

  /*
   * ==========================================
   * BACK
   * ==========================================
   */

  const handleBack = () => {
    navigate("/profile/setup");
  };

  /*
   * ==========================================
   * CONTINUE
   * ==========================================
   */

  const handleContinue = () => {
    if (selectedGoals.length === 0) {
      setError("Select at least one subject, or skip this step.");
      return;
    }

    setError("");
    console.log("Selected goals:", selectedGoals);

    /*
     * Later:
     *
     * await saveGoals(selectedGoals);
     */

    navigate("/profile/setup/step-3");
  };

  /*
   * ==========================================
   * CUSTOM GOALS
   * ==========================================
   *
   * These are goals that were entered manually
   * instead of coming from GOAL_OPTIONS.
   */

  const customGoals = selectedGoals.filter(
    (goal) =>
      !GOAL_OPTIONS.includes(goal as GoalOption)
  );

  return (
    <main className={styles.page}>
      {/* ======================================
          BRAND PANEL
      ======================================= */}

      <BrandPanel />

      {/* ======================================
          GOALS PANEL
      ======================================= */}

      <section className={styles.formPanel}>
        <div className={styles.content}>
          {/* ====================================
              STEP HEADER
          ==================================== */}

          <div className={styles.stepHeader}>
            <span>
              Step {currentStep} of {totalSteps} - Goals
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
              What do you want to learn?
            </h1>

            <p>
              Select all that apply. You can
              change these later
            </p>
          </header>

          {/* ====================================
              GOALS
          ==================================== */}

          <div className={styles.goals}>
            {/* PREDEFINED GOALS */}

            {GOAL_OPTIONS.map((goal) => {
              const isSelected =
                selectedGoals.includes(goal);

              return (
                <button
                  key={goal}
                  type="button"
                  className={`${styles.goal} ${
                    isSelected
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() =>
                    handleGoalToggle(goal)
                  }
                  aria-pressed={isSelected}
                >
                  {goal}
                </button>
              );
            })}

            {/* CUSTOM GOALS */}

            {customGoals.map((goal) => (
              <button
                key={goal}
                type="button"
                className={`${styles.goal} ${styles.selected}`}
                onClick={() =>
                  handleCustomSubjectRemove(goal)
                }
                aria-pressed="true"
              >
                {goal}
              </button>
            ))}
          </div>

          {/* ====================================
              CUSTOM SUBJECT
          ==================================== */}

          <input
            type="text"
            value={customSubject}
            onChange={handleCustomSubjectChange}
            onKeyDown={handleCustomSubjectKeyDown}
            placeholder="Please type other subjects and click enter..."
            className={styles.customSubject}
            aria-label="Other subject"
            disabled={
              selectedGoals.length >= MAX_GOALS
            }
          />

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

export default GoalsSetup;