import { BrandPanel } from "../../components/ui/BrandPanel";
import styles from "./TutorSignup.module.css";
import OTPVerification from "./TutorOTPVerification";

const TutorEmailVerification = () => {
  return (
     <main className={styles.page}>
      <BrandPanel />
      
      <section className={styles.formPanel}>
         <OTPVerification/>
      </section>
      </main>
  )
}

export default TutorEmailVerification