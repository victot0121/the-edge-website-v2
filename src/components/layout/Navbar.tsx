import './styles.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
     <nav>
      <div className="wrap nav-inner">
        <Link to="/" className="brand">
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
          The Edge
        </Link>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#offerings">For families</a>
          <a href="#teachers">For teachers</a>
          <a href="#contact">Contact</a>
          {/* <!-- [BACKEND HOOK 2] repoint to /browse once the app is live --> */}
          <Link to="/login-as" className="nav-login">
            Log in
          </Link>
          <Link to="/role" className="nav-cta">
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar