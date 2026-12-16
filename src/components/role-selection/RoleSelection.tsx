import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { RoleOption, UserRole } from "../../types/role";
import { RoleCard } from "./RoleCard";
import styles from "./RoleSelection.module.css";
import logo from '../../assets/logo2.svg'

interface RoleSelectionProps {
  mode?: "signup" | "login";
}

const ROLE_OPTIONS: readonly RoleOption[] = [
  {
    id: "tutor",
    title: "I am a Tutor",
    subtitle: "Create Classes",
    features: [
      "Teach",
      "Manage Student Progress",
    ],
  },
  {
    id: "student",
    title: "I am a Student",
    subtitle: "Join Classes",
    features: [
      "Learn",
      "Track Performance",
    ],
  },
];

export function RoleSelection({ mode = "signup" }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] =
    useState<UserRole | null>(null);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const navigate = useNavigate();
  const isLogin = mode === "login";

  const handleContinue = () => {
    if (!selectedRole) {
      return;
    }

    console.log("Selected role:", selectedRole);

    //Navigation will be added here.
    if (isLogin) {
      navigate(selectedRole === "tutor" ? "/Tutorlogin" : "/login");
      return;
    }

    navigate(selectedRole === "tutor" ? "/tutor-signup" : "/student-signup");
  };

  return (
    <main className={styles.page}>
      {/* Brand Panel */}
      <section
        className={styles.brandPanel}
        aria-label="The Edge"
      >
        <div className={styles.brand}>
          <div className={styles.logoMark}>
            <img src={logo} alt="The Edge logo" />
          </div>
        </div>
      </section>

      {/* Role Panel */}
      <section className={styles.rolePanel}>
        <div className={styles.roleContent}>
          <header className={styles.header}>
            <h1>Welcome to The Edge</h1>

            <p>
              {isLogin ? "Select your role to log in" : "Select your role to get started"}
            </p>
          </header>

          <div className={styles.roles}>
            {ROLE_OPTIONS.map((role) => (
              <RoleCard
                key={role.id}
                role={role}
                selectedRole={selectedRole}
                onSelect={handleRoleSelect}
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.continueButton}
            disabled={!selectedRole}
            onClick={handleContinue}
          >
            Continue
          </button>
        </div>
      </section>
    </main>
  );
}