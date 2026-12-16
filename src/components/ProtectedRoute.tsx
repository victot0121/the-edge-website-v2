import { type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useStudentAuth } from "../auth/useStudentAuth";
import LandingPageLoader from "./PageLoader";

type UserRole = "student" | "tutor";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
  redirectTo?: string;
}

export const ProtectedRoute = ({
  children,
  allowedRoles = ["student", "tutor"],
  redirectTo,
}: ProtectedRouteProps) => {
  const location = useLocation();
  const accessToken = useStudentAuth((state) => state.accessToken);
  const isLoading = useStudentAuth((state) => state.isLoading);

  if (isLoading && !accessToken) {
    return <LandingPageLoader />;
  }

  if (!accessToken) {
    const fallbackLogin =
      redirectTo ?? (allowedRoles.includes("tutor") ? "/Tutorlogin" : "/login");
    return <Navigate to={fallbackLogin} replace state={{ from: location }} />;
  }

  return <>{children}</>;
};

export const GuestRoute = ({ children }: { children: ReactNode }) => {
  const accessToken = useStudentAuth((state) => state.accessToken);

  if (accessToken) {
    return <Navigate to="/student/dashboard" replace />;
  }

  return <>{children}</>;
};