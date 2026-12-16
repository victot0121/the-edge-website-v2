import { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import LandingPageLoader from "./components/PageLoader";
import { AnimatePresence } from "framer-motion";
import { GuestRoute, ProtectedRoute } from "./components/ProtectedRoute";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const RoleSectionPage = lazy(() => import("./pages/RoleSection"));
const LoginRoleSelection = lazy(() => import("./pages/LoginRoleSelection"));
const TutorSignup = lazy(() => import("./auth/Tutor/TutorSignup"));
const StudentSignup = lazy(() => import("./auth/Student/StudentSignup"));
const Emailverification = lazy(
  () => import("./auth/Student/Emailverification"),
);
const TutorEmailVerification = lazy(
  () => import("./auth/Tutor/TutorEmailVerification"),
);
const VerifySucesspage = lazy(() => import("./auth/Student/VerifySucesspage"));
const TutorVerifySucesspage = lazy(
  () => import("./auth/Tutor/TutorVerifySucesspage"),
);
const LoginPage = lazy(() => import("./auth/Student/Login"));
const ForgotPassword = lazy(() =>
  import("./auth/Student/PasswordRecovery").then((module) => ({
    default: module.ForgotPasswordPage,
  })),
);
const ResetPassword = lazy(() =>
  import("./auth/Student/PasswordRecovery").then((module) => ({
    default: module.ResetPasswordPage,
  })),
);
const Tutorlogin = lazy(() => import("./auth/Tutor/TutorLogin"));

const ProfileSetup = lazy(() => import("./auth/Student/ProfileSetup"));
const GoalsSetup = lazy(() => import("./auth/Student/GoalsSetup"));
const LevelSetUp = lazy(() => import("./auth/Student/LevelSetup"));
const MethodSetup = lazy(() => import("./auth/Student/MethodSetup"));
const AvailabilitySetup = lazy( () => import("./auth/Student/AvailabilitySetup"));

const FindTutors = lazy(() => import("./pages/FindTutors"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const location = useLocation();

  return (
    <Suspense fallback={<LandingPageLoader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/*  Landing */}
          <Route path="/" element={<LandingPage />} />

          {/*  role  */}
          <Route path="/role" element={<RoleSectionPage />} />
          <Route path="/login-as" element={<LoginRoleSelection />} />

          {/*  tutor */}
          <Route path="/tutor-signup" element={
            <TutorSignup />
            } />
          <Route path="/Tutorlogin" element={<Tutorlogin />} />
          <Route path="/Tutorverify" element={<TutorEmailVerification />} />
          <Route path="/TutorVerifySucesspage" element={<TutorVerifySucesspage />} />

          {/*  student  */}

          <Route path="/student-signup" element={
            <GuestRoute>
              <StudentSignup />
            </GuestRoute>
          } />
          <Route path="/verify" element={
            <GuestRoute>
              <Emailverification />
            </GuestRoute> 
          } />
          <Route path="/VerifySucesspage" element={
            <GuestRoute>
              <VerifySucesspage />
            </GuestRoute>
          } />
  
          <Route path="/login" element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          } />
          <Route path="/forgot-password" element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          } />
          <Route path="/reset-password" element={
            <GuestRoute>
              <ResetPassword />
            </GuestRoute>
          } />

          {/* student ---  Profile Setup */}
          <Route path="/profile/setup" element={
            <GuestRoute>
              <ProfileSetup />
            </GuestRoute>
          } />
          <Route path="/profile/setup/step-2" element={
            <GuestRoute>
              <GoalsSetup />
            </GuestRoute>
          } />
          <Route path="/profile/setup/step-3" element={
            <GuestRoute>
              <LevelSetUp />
            </GuestRoute>
          } />
          <Route path="/profile/setup/step-4" element={
            <GuestRoute>
              <MethodSetup />
            </GuestRoute>
          } />
          <Route path="/profile/setup/step-5" element={
            <GuestRoute>
              <AvailabilitySetup />
            </GuestRoute>
          } />

          {/* Dashboard for tutor */}
          {/* Student pages */}
          <Route path="/find-tutors" element={
            <ProtectedRoute allowedRoles={["student"]}>
               <FindTutors />
            </ProtectedRoute>
            
            } />
          <Route path="/student/dashboard" element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          } />
          <Route path="/student/dashboard2" element={
            <StudentDashboard />
          }/>
          <Route path="/student/dashboard3" element={
             <FindTutors />
          }/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export default App;
