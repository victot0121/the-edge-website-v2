import { BrandPanel } from "../../components/ui/BrandPanel";
import styles from "../Tutor/TutorSignup.module.css";
import OTPVerification from "../Student/OTPVerification";


const Emailverification = () => {
  return (
     <main className={styles.page}>
      <BrandPanel />

      <section className={styles.formPanel}>
          <OTPVerification/>
      </section>
    </main>
  )
}

export default Emailverification