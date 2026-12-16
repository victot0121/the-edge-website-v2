import { motion } from "framer-motion";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import { BrandPanel } from "../../components/ui/BrandPanel";
import verifyImage from "../../assets/verifysucess2.svg";

import styles from "./TutorVerifySucesspage.module.css";


const TutorVerifySucesspage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (
    !location.state ||
    typeof location.state !== "object" ||
    !("verificationComplete" in location.state) ||
    location.state.verificationComplete !== true
  ) {
    return <Navigate to="/Tutorlogin" replace />;
  }

  const handleContinue = () => {
    navigate("/Tutorlogin");
  };

  return (
      <main className={styles.page}>
      {/* Brand Panel */}
      <BrandPanel />

      {/* Verification Panel */}
      <section className={styles.formPanel}>
        <motion.div
          className={styles.content}
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
        >
          {/* Success Message */}
          <div className={styles.verifyContent}>
            <p className={styles.message}>
              Verification Successful
            </p>

            <img
              className={styles.verifyIcon}
              src={verifyImage}
              alt="Verification successful"
            />
          </div>

          {/* Continue */}
          <button
            type="button"
            className={styles.continueButton}
            onClick={handleContinue}
          >
            Continue to Login
          </button>
        </motion.div>
      </section>
    </main>
  )
}

export default TutorVerifySucesspage