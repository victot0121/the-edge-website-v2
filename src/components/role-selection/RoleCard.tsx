import type { RoleOption, UserRole } from "../../types/role";
import styles from "./RoleCard.module.css";
import tutor from '../../assets/profile1.svg'
import student from '../../assets/profile2.svg'


interface RoleCardProps {
  role: RoleOption;
  selectedRole: UserRole | null;
  onSelect: (role: UserRole) => void;
}

export function RoleCard({
  role,
  selectedRole,
  onSelect,
}: RoleCardProps) {
  const isSelected = selectedRole === role.id;

  return (
    <button
      type="button"
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
      onClick={() => onSelect(role.id)}
      aria-pressed={isSelected}
    >
      <span className={styles.avatar} aria-hidden="true">
        {role.id === "tutor" ? (
          <img src={tutor} alt="Tutor" />
        ) : (
          <img src={student} alt="Student" />
        )}
      </span>

       <span className={styles.content}>
        <span className={styles.title}>
          {role.title}
        </span>

        <span className={styles.subtitle}>
          {role.subtitle}
        </span>

        <span className={styles.features}>
          {role.features.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </span>
      </span>
    </button>
  );
}

