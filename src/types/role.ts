export type UserRole = "tutor" | "student";

export interface RoleOption {
  id: UserRole;
  title: string;
  subtitle: string;
  features: string[];
}

