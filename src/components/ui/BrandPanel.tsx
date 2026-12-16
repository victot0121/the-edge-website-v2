import logo from "../../assets/logo2.svg";
import styles from "./BrandPanel.module.css";

export function BrandPanel() {
  return (
    <section
      className={styles.brandPanel}
      aria-label="The Edge"
    >
      <div className={styles.brand}>
        <img
          src={logo}
          alt="The Edge"
        />
      </div>
    </section>
  );
}