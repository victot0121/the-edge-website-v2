import "./styles.css";

const Footer = () => {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <div className="lamp-row">
              <span className="lamp" aria-hidden="true">
                <svg viewBox="0 0 100 90" fill="none" stroke="currentColor">
                  <circle cx="50" cy="11" r="3.4" stroke-width="2.4" />
                  <path
                    d="M43 16 L47 33 M50 14 L50 33 M57 16 L53 33"
                    stroke-width="1.8"
                  />
                  <path
                    d="M38 33 L62 33 L57 41 L43 41 Z"
                    stroke-width="2.4"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M43 41 C30 52 32 70 50 78 C68 70 70 52 57 41"
                    stroke-width="2.4"
                    stroke-linejoin="round"
                  />
                  <circle
                    className="lamp-light"
                    cx="50"
                    cy="58"
                    r="7"
                    stroke-width="1.4"
                  />
                  <path
                    className="lamp-flame"
                    d="M50 50 C53 54 53 58 50 61 C47 58 47 54 50 50 Z"
                  />
                </svg>
              </span>
              <span
                ><span className="nm">The Edge</span
                ><span className="tg">Knowledge is light</span></span
              >
            </div>
            <p>
              Restoring authentic Islamic knowledge to families across Nigeria —
              profiled teachers, near you, in person or online.
            </p>
          </div>
          <div className="foot-col">
            <h4>Explore</h4>
            <a href="#how">How it works</a>
            <a href="#offerings">For families</a>
            <a href="#teachers">For teachers</a>
            <a href="#start">Join the waitlist</a>
          </div>
          <div className="foot-col">
            <h4>Visit &amp; contact</h4>
            <a
              href="https://maps.google.com/maps?q=Tobun%20Street%2C%20Yaba%2C%20Lagos"
              target="_blank"
              rel="noopener"
              >Duplex 3, No. 9 Tobun Street, Yaba, Lagos</a
            >
            <a href="tel:+2348033701705">+234 803 370 1705</a>
            <a href="mailto:emadrasa01@gmail.com">emadrasa01@gmail.com</a>
            <a href="the-edge-conditions.html">Conditions of Service</a>
            <a href="the-edge-privacy.html">Privacy Policy</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 The Edge. All rights reserved.</span>
          <span>
            <a href="the-edge-conditions.html">Conditions of Service</a> ·
            <a href="the-edge-privacy.html">Privacy Policy</a> · Governed by the
            laws of Nigeria
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
