import { BrandPanel } from "../../components/ui/BrandPanel";
import TutorSignupForm from "../../pages/TutorSignupForm";
import styles from "./TutorSignup.module.css";

const TutorSignup = () => {
  return (
    <main className={styles.page}>
      <BrandPanel />

      <section className={styles.formPanel}>
        <TutorSignupForm />
      </section>
    </main>
  )
}

export default TutorSignup