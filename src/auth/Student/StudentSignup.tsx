import { BrandPanel } from "../../components/ui/BrandPanel";
import { SignupForm } from "../../pages/SignupForm";
import styles from "../Tutor/TutorSignup.module.css";

const StudentSignup = () => {
  return (
   <main className={styles.page}>
      <BrandPanel />

      <section className={styles.formPanel}>
        <SignupForm />
      </section>
    </main>
  )
}

export default StudentSignup