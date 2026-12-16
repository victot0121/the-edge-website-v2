import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiHome } from "react-icons/fi";
import Logo from "../assets/logo2.svg";
import styles from "./NotFound.module.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className={styles.page}>
      <div className={styles.ambientOne} />
      <div className={styles.ambientTwo} />

      <button
        type="button"
        className={styles.brand}
        onClick={() => navigate("/")}
        aria-label="Go to The Edge home page"
      >
        <img src={Logo} alt="" />
        <span>The Edge</span>
      </button>

      <section className={styles.content} aria-labelledby="not-found-title">
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.orbit}>
            <span className={styles.orbitDotOne} />
            <span className={styles.orbitDotTwo} />
          </div>

          <div className={styles.niche}>
            <div className={styles.nicheGlow} />
            <div className={styles.book}>
              <div className={styles.bookPageLeft}>
                <span />
              </div>
              <div className={styles.bookPageRight}>
                <span />
              </div>
            </div>
          </div>

          <div className={styles.errorCode}>
            <span>4</span>
            <span>0</span>
            <span>4</span>
          </div>
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>Page not found</p>
          <h1 id="not-found-title">You have wandered off the path.</h1>
          <p className={styles.description}>
            The page you are looking for does not exist or may have moved.
            Let us guide you back to the right place.
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => navigate("/", { replace: true })}
            >
              <FiHome size={18} />
              Back to home
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => navigate(-1)}
            >
              <FiArrowLeft size={18} />
              Go back
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
