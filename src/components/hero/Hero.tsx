import './Styles.css'
import {Link} from "react-router-dom"

const Hero = () => {
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="arabic">العِلْمُ نُور</span>
            <span className="en">Knowledge is light</span>
          </span>
          <h1>
            Authentic Islamic knowledge, taught by teachers you can <em>trust</em>.
          </h1>
          <p className="lede">
            The Edge connects Muslim families across Nigeria with profiled home
            tutors and Asaatiz for Arabic and the Islamic sciences — in person
            near you, or live and recorded online.
          </p>
          <div className="hero-cta">
            {/* <!-- [BACKEND HOOK 2] repoint to /browse once the app is live --> */}
            <Link className="btn btn-primary" to="/tutor-signup">Find a teacher</Link>
            <Link className="btn btn-ghost" to="/student-signup">Teach with The Edge</Link>
          </div>
          <div className="trust">
            <span
              ><svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M12 2l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V5l7-3z"
                  stroke-linejoin="round"
                />
                <path d="M9 12l2 2 4-4" /></svg>
              Vetted &amp; background-checked</span>
            <span>
                <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2">
                <path
                  d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"
                  stroke-linejoin="round"
                />
                <circle cx="12" cy="10" r="2.5" /></svg>
                Matched to your location
              </span>
            <span
              ><svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M4 5h16M4 5v14M4 19h16M20 5v14M8 9h8M8 13h5"
                  stroke-linecap="round" />
                </svg>
                  Arabic · Qur’an · Islamic sciences
                </span>
          </div>
        </div>
        <div className="hero-art">
          <div className="niche">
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
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero