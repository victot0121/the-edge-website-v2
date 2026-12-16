import '../hero/Styles.css'
import { useState } from "react";
import { Link } from "react-router-dom";
import { isValidEmailAddress } from "../../utils/signupValidation";

const   Howitworks = () => {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistMessage, setWaitlistMessage] = useState("");
  const [waitlistMessageIsError, setWaitlistMessageIsError] = useState(false);

  const handleWaitlistSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmailAddress(waitlistEmail)) {
      setWaitlistMessage("Enter a valid email address.");
      setWaitlistMessageIsError(true);
      return;
    }

    setWaitlistMessage(
      "Your email is valid, but waitlist registration is not connected yet.",
    );
    setWaitlistMessageIsError(false);
  };

  return (
    <>
        {/* <!-- ======================= HOW IT WORKS ======================= --> */}
    <section id="how">
      <div className="wrap">
        <span className="sec-eyebrow eyebrow">How it works</span>
        <h2 className="sec-title display">
          Bringing the madrasa home, in three steps.
        </h2>
        <div className="steps">
          <div className="step">
            <div className="num">01</div>
            <h3>Tell us who’s learning</h3>
            <p>
              Create a profile for each child or learner and choose the subjects
              you want — from Qur’anic recitation to spoken Arabic.
            </p>
          </div>
          <div className="step">
            <div className="num">02</div>
            <h3>Get matched nearby</h3>
            <p>
              We surface qualified teachers closest to you first, each with a
              full, verified profile so you can choose with confidence.
            </p>
          </div>
          <div className="step">
            <div className="num">03</div>
            <h3>Book and begin</h3>
            <p>
              Pay monthly or yearly in advance, then learn at home or online —
              with progress recorded along the way.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* <!-- ======================= FOR FAMILIES ======================= --> */}
    <section id="offerings">
      <div className="wrap">
        <span className="sec-eyebrow eyebrow">For families</span>
        <h2 className="sec-title display">
          Everything a learner needs, in one place.
        </h2>
        <p className="sec-intro">
          Whether you want a teacher at your door or a structured library to
          study from, The Edge keeps the standard high and the record clear.
        </p>
        <div className="cards">
          <div className="card">
            <div className="ic">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" stroke-linecap="round" />
              </svg>
            </div>
            <div>
              <h3>Profiled home tutors</h3>
              <p>
                Every teacher is assessed for competence, character, and
                qualification before they ever appear on the platform.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="ic">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="5" width="18" height="13" rx="2" />
                <path d="M10 9l5 3-5 3z" stroke-linejoin="round" />
              </svg>
            </div>
            <div>
              <h3>Recorded className library</h3>
              <p>
                Learn at your own pace from structured, pre-recorded lessons you
                can return to as often as you need.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="ic">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M8 21h8M12 18v3" stroke-linecap="round" />
                <path d="M8 11l2.5 2.5L16 8" />
              </svg>
            </div>
            <div>
              <h3>Live sessions &amp; assessments</h3>
              <p>
                Join scheduled online classNamees, sit assessments, and see
                understanding tested — not just attendance logged.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="ic">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M6 3h9l3 3v15H6z" stroke-linejoin="round" />
                <path d="M9 8h6M9 12h6M9 16h4" stroke-linecap="round" />
              </svg>
            </div>
            <div>
              <h3>Private student profiles</h3>
              <p>
                Each learner keeps a private record of lessons and assessments,
                visible to both parent and student over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* <!-- ======================= TEACHERS ======================= --> */}
    <section id="teachers" className="band">
      <div className="wrap">
        <div className="inner">
          <span className="eyebrow" style={{ display: 'block', marginBottom: '14px' }}>
              For teachers
              </span>
          <h2>Teach with The Edge.</h2>
          <p>
            Join a network of Asaatiz committed to excellence. We profile
            teachers who meet our standards, support you with continuous
            training in ethics, communication, and emotional intelligence, and
            connect you with families near you.
        </p>
           {/*  <!-- [BACKEND HOOK 2] repoint to /teach (teacher application) once live --> */}
          <Link className="btn btn-primary" to="/role">Apply to teach</Link>
        </div>
      </div>
    </section>


      {/* <!-- ======================= WAITLIST ======================= --> */}
    <section id="start" className="waitlist">
      <div className="wrap">
        <p className="arabic">بسم الله نبدأ</p>
        <h2 className="sec-title display" style={{ marginBottom: '14px' }}>
          Begin with the right teacher.
        </h2>
        <p className="sec-intro" style={{ marginBottom: '0' }}>
          Leave your email and we’ll tell you the moment The Edge opens in your
          city.
        </p>

        {/* <!-- NOTE: no <form> submit reload — handled by JS below. --> */}
        <form className="signup" onSubmit={handleWaitlistSubmit} noValidate>
          <div className="field">
            <input
              type="email"
              id="waitlist-email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-label="Email address"
              aria-invalid={waitlistMessageIsError}
              value={waitlistEmail}
              onChange={(event) => {
                setWaitlistEmail(event.target.value);
                setWaitlistMessage("");
              }}
              required
            />
            <button className="btn btn-primary" id="signupBtn" type="submit">
              Join the waitlist
            </button>
          </div>
          <p className="signup-note" id="formNote" role={waitlistMessageIsError ? "alert" : "status"}>
            {waitlistMessage || "We’ll only write to you about The Edge."}
          </p>
          <p className="signup-fine">
            By joining, you agree to our
            <a href="the-edge-conditions.html"> Conditions of Service </a> and
            <a href="the-edge-privacy.html"> Privacy Policy</a>.
          </p>
        </form>
      </div>
    </section>

    <section id="contact">
      <div className="wrap">
        <span className="sec-eyebrow eyebrow">Contact</span>
        <h2 className="sec-title display">Come and find us in Yaba.</h2>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Reach The Edge</h3>
            <p className="sub">
              We’d be glad to hear from families and teachers alike.
            </p>
            <div className="contact-row">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"
                  stroke-linejoin="round"
                />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>Duplex 3, No. 9 Tobun Street,<br />Yaba, Lagos, Nigeria</span>
            </div>
            <div className="contact-row">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
                  stroke-linejoin="round"
                />
              </svg>
              <a href="tel:+2348033701705">+234 803 370 1705</a>
            </div>
            <div className="contact-row">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M4 7l8 6 8-6" stroke-linecap="round" />
              </svg>
              <a href="mailto:emadrasa01@gmail.com">emadrasa01@gmail.com</a>
            </div>
          </div>
          <iframe
            className="map-embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Tobun%20Street%2C%20Yaba%2C%20Lagos&z=15&output=embed"
            title="The Edge — Tobun Street, Yaba, Lagos"
          ></iframe>
        </div>
      </div>
    </section>
        
    </>
  )
}

export default Howitworks