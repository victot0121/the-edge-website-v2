import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useStudentAuth } from "../auth/useStudentAuth";
import styles from "./FindTutors.module.css";

function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

const tutors = [
  {
    id: 1,
    name: "Ustadh Ibrahim Al-Qasim",
    initials: "IA",
    verified: true,
    subject: "Arabic",
    subjects: ["Arabic", "Quran", "Tajweed"],
    languages: ["English", "Yoruba", "Arabic"],
    qualification: "Ijazah holder from Al-Azhar University",
    experience: "12 years experience",
    rating: "4.9",
    reviews: 87,
    students: 42,
    price: "₦40k",
    billingPeriod: "/month",
    level: "All Levels",
    location: "Lagos, Nigeria",
    description:
      "Ijazah holder from Al-Azhar University with 12 years teaching experience. Specialises in classical Arabic and Quranic sciences.",
    availability: "Available for new students",
  },
  {
    id: 2,
    name: "Ustadha Fatima Bello",
    initials: "FB",
    verified: true,
    subject: "Tajweed",
    subjects: ["Tajweed", "Quran"],
    languages: ["English", "Hausa", "Arabic"],
    qualification: "B.A. Islamic Studies",
    experience: "6 years experience",
    rating: "4.9",
    reviews: 98,
    students: 35,
    price: "₦30k",
    billingPeriod: "/month",
    level: "Beginner - Advanced",
    location: "Abuja, Nigeria",
    description:
      "Dedicated Tajweed instructor helping learners apply articulation rules with clarity and confidence.",
    availability: "Available for new students",
  },
  {
    id: 3,
    name: "Ustadh Yusuf Ibrahim",
    initials: "YI",
    verified: true,
    subject: "Arabic",
    subjects: ["Arabic", "Islamic Studies"],
    languages: ["English", "Arabic"],
    qualification: "M.A. Arabic Language",
    experience: "7 years experience",
    rating: "4.8",
    reviews: 85,
    students: 29,
    price: "₦35k",
    billingPeriod: "/month",
    level: "Intermediate",
    location: "Online",
    description:
      "Specializing in Classical and Modern Standard Arabic, grammar (Nahw), morphology (Sarf), and conversational fluency.",
    availability: "Available for new students",
  },
  {
    id: 4,
    name: "Dr. Zaynab Abubakar",
    initials: "ZA",
    verified: true,
    subject: "Islamic Studies",
    subjects: ["Islamic Studies", "Fiqh", "Sirah"],
    languages: ["English", "Hausa", "Arabic"],
    qualification: "Ph.D. Islamic Thought",
    experience: "10 years experience",
    rating: "5.0",
    reviews: 145,
    students: 64,
    price: "₦45k",
    billingPeriod: "/month",
    level: "All Levels",
    location: "Lagos, Nigeria",
    description:
      "Structured and engaging lessons covering foundational Islamic sciences, ethics, and contemporary applications.",
    availability: "Available for new students",
  },
  {
    id: 5,
    name: "Ustadh Bilal Sulaiman",
    initials: "BS",
    verified: true,
    subject: "Fiqh",
    subjects: ["Fiqh", "Hadith"],
    languages: ["English", "Yoruba", "Arabic"],
    qualification: "B.A. Shariah & Law",
    experience: "5 years experience",
    rating: "4.8",
    reviews: 76,
    students: 24,
    price: "₦32k",
    billingPeriod: "/month",
    level: "Beginner - Intermediate",
    location: "Abuja, Nigeria",
    description:
      "Making Fiqh practical and easy to understand through classical texts and everyday examples.",
    availability: "Available for new students",
  },
  {
    id: 6,
    name: "Ustadh Tariq Al-Mansoor",
    initials: "TA",
    verified: true,
    subject: "Hadith",
    subjects: ["Hadith", "Sirah", "Arabic"],
    languages: ["English", "Arabic"],
    qualification: "M.A. Hadith Sciences",
    experience: "9 years experience",
    rating: "4.9",
    reviews: 110,
    students: 51,
    price: "₦38k",
    billingPeriod: "/month",
    level: "Advanced",
    location: "Online",
    description:
      "In-depth study of prophetic traditions, chains of narration, and commentary on classical collections.",
    availability: "Available for new students",
  },
];

const categories = [
  "All",
  "Quran",
  "Tajweed",
  "Arabic",
  "Islamic Studies",
  "Fiqh",
  "Hadith",
  "Sirah",
];

const locations = ["All Locations", "Lagos", "Abuja", "Online"];

const FindTutors = () => {
  const navigate = useNavigate();
  const logout = useStudentAuth((state) => state.logout);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [location, setLocation] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTutor, setSelectedTutor] = useState<(typeof tutors)[number] | null>(null);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Unable to complete the server logout.", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const filteredTutors = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return tutors.filter((tutor) => {
      const matchesSearch =
        !query ||
        tutor.name.toLowerCase().includes(query) ||
        tutor.subject.toLowerCase().includes(query) ||
        tutor.subjects.some((sub) => sub.toLowerCase().includes(query));

      const matchesCategory =
        activeCategory === "All" ||
        tutor.subject.toLowerCase() === activeCategory.toLowerCase() ||
        tutor.subjects.some(
          (sub) => sub.toLowerCase() === activeCategory.toLowerCase()
        );

      const matchesLocation =
        !location ||
        location === "All Locations" ||
        tutor.location?.toLowerCase().includes(location.toLowerCase());

      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [debouncedSearch, activeCategory, location]);

  return (
    <main className={styles.page}>
      <div className={styles.topSection}>
        {/* Navigation */}
        <nav className={styles.navbar}>
          <Link to="/" className={styles.logo}>
            <div className={styles.logoMark}>
              <svg width="26" height="34" viewBox="0 0 28 36" fill="none">
                <path
                  d="M14 14C8.5 14 4 18.5 4 24C4 29.5 14 34 14 34C14 34 24 29.5 24 24C24 18.5 19.5 14 14 14Z"
                  stroke="#B89B5E"
                  strokeWidth="1.6"
                />
                <circle cx="14" cy="24" r="4.5" stroke="#B89B5E" strokeWidth="1.4" />
                <path d="M8 11H20M9 8.5H19" stroke="#B89B5E" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14 2V8M10 4L12 8M18 4L16 8" stroke="#B89B5E" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoThe}>The</span>
              <strong className={styles.logoEdge}>EDGE</strong>
            </div>
          </Link>

          <div className={styles.navRight}>
            <div className={styles.navLinks}>
              <NavLink
                to="/find-tutors"
                className={({ isActive }) =>
                  isActive ? styles.activeLink : undefined
                }
              >
                Find a Tutor
              </NavLink>
              <NavLink
                to="/student/dashboard"
                className={({ isActive }) =>
                  isActive ? styles.activeLink : undefined
                }
              >
                Dashboard
              </NavLink>
            </div>

            <div className={styles.navActions}>
              <button
                type="button"
                className={styles.notificationButton}
                aria-label="Notifications"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>

              <button
                type="button"
                className={styles.profileButton}
                aria-label="Profile"
              >
                M
              </button>

              <button
                type="button"
                className={styles.logoutButton}
                onClick={handleLogout}
                aria-label="Log out"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Hero / Search */}
        <section className={styles.hero}>
          <h1>Find the right tutor, at your convenience</h1>
          <p>Explore the right tutor for your Arabic and Islamic learning.</p>

          <form
            className={styles.searchRow}
            onSubmit={(event) => event.preventDefault()}
          >
            <div className={styles.searchInputBox}>
              <input
                type="search"
                placeholder="Search by name or subject"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className={styles.locationBox}>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Location"
              >
                <option value="">Location</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className={styles.searchSubmitBtn}>
              Search tutors
            </button>
          </form>

          {/* Categories */}
          <div className={styles.categories}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? styles.categoryActive
                    : styles.category
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Tutors */}
      <section className={styles.tutorsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Suggested tutors</h2>
            <p>Explore tutors who match your learning needs.</p>
          </div>

          <span>{filteredTutors.length} tutors found</span>
        </div>

        <div className={styles.tutorGrid}>
          {filteredTutors.map((tutor) => (
            <article key={tutor.id} className={styles.tutorCard}>
              {/* Top-Right Flush Available Badge */}
              <div className={styles.availableBadge}>
                <span className={styles.availableDot} />
                <span>Available</span>
              </div>

              {/* Card Header */}
              <div className={styles.cardHeader}>
                <div className={styles.cardAvatar}>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6f7a74"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 19c0-3 3.1-5 7-5s7 2 7 5" />
                  </svg>
                </div>

                <div className={styles.cardHeaderContent}>
                  <div className={styles.cardNameRow}>
                    <h3>{tutor.name}</h3>
                    {tutor.verified && (
                      <span
                        className={styles.verifiedBadge}
                        aria-label="Verified tutor"
                        title="Verified tutor"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 2L14.4 4.1L17.6 3.8L18.5 6.9L21.3 8.5L20.4 11.6L21.3 14.7L18.5 16.3L17.6 19.4L14.4 19.1L12 21.2L9.6 19.1L6.4 19.4L5.5 16.3L2.7 14.7L3.6 11.6L2.7 8.5L5.5 6.9L6.4 3.8L9.6 4.1L12 2Z"
                            fill="#1c1f1d"
                          />
                          <path
                            d="M8.5 12L10.8 14.3L15.5 9.6"
                            stroke="#ffffff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    )}
                  </div>

                  <p className={styles.cardLocation}>{tutor.location}</p>

                  <div className={styles.cardRatingPriceRow}>
                    <div className={styles.cardStarsRow}>
                      <span className={styles.stars}>★★★★★</span>
                      <span className={styles.ratingScore}>
                        {tutor.rating} ({tutor.reviews})
                      </span>
                    </div>

                    <div className={styles.cardPrice}>
                      <strong>{tutor.price}</strong>
                      <span>{tutor.billingPeriod}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subject Pills */}
              <div className={styles.cardSubjectsRow}>
                {tutor.subjects.map((sub) => (
                  <span key={sub} className={styles.cardSubjectPill}>
                    {sub}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className={styles.description}>{tutor.description}</p>

              {/* Languages */}
              <p className={styles.cardLanguages}>
                Languages: {tutor.languages.join(", ")}
              </p>

              {/* Action Buttons */}
              <div className={styles.cardActions}>
                <button
                  type="button"
                  onClick={() => setSelectedTutor(tutor)}
                  className={styles.viewProfileOutlineBtn}
                >
                  View profile
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTutor(tutor)}
                  className={styles.bookSolidBtn}
                >
                  Book
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredTutors.length === 0 && (
          <div className={styles.emptyState}>
            <h3>No tutors found</h3>
            <p>Try another subject, location, or search term.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setLocation("");
                setActiveCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Tutor Profile Modal */}
      {selectedTutor && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedTutor(null)}
        >
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={styles.modalHeader}>
              <div className={styles.modalAvatar}>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7b8680"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 19c0-3 3.1-5 7-5s7 2 7 5" />
                </svg>
              </div>

              <div className={styles.modalHeaderInfo}>
                <div className={styles.modalNameRow}>
                  <h2>{selectedTutor.name}</h2>
                  {selectedTutor.verified && (
                    <span
                      className={styles.verifiedBadge}
                      aria-label="Verified tutor"
                      title="Verified tutor"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 2L14.4 4.1L17.6 3.8L18.5 6.9L21.3 8.5L20.4 11.6L21.3 14.7L18.5 16.3L17.6 19.4L14.4 19.1L12 21.2L9.6 19.1L6.4 19.4L5.5 16.3L2.7 14.7L3.6 11.6L2.7 8.5L5.5 6.9L6.4 3.8L9.6 4.1L12 2Z"
                          fill="#1c1f1d"
                        />
                        <path
                          d="M8.5 12L10.8 14.3L15.5 9.6"
                          stroke="#ffffff"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                </div>

                <p className={styles.modalLocation}>{selectedTutor.location}</p>

                <div className={styles.modalStarsRow}>
                  <span className={styles.stars}>★★★★★</span>
                  <span className={styles.ratingScore}>
                    {selectedTutor.rating} ({selectedTutor.reviews})
                  </span>
                </div>
              </div>

              <div className={styles.modalRightMeta}>
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={() => setSelectedTutor(null)}
                  aria-label="Close profile"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>

                <div className={styles.modalPrice}>
                  <strong>{selectedTutor.price}</strong>
                  <span>{selectedTutor.billingPeriod}</span>
                </div>
              </div>
            </div>

            <hr className={styles.modalDivider} />

            {/* Modal Body */}
            <div className={styles.modalBody}>
              <div className={styles.modalSection}>
                <span className={styles.modalSectionLabel}>ABOUT</span>
                <p className={styles.modalAboutText}>
                  {selectedTutor.description}
                </p>
              </div>

              <div className={styles.modalSection}>
                <span className={styles.modalSectionLabel}>SUBJECTS</span>
                <div className={styles.modalSubjectsList}>
                  {selectedTutor.subjects.map((sub) => (
                    <span key={sub} className={styles.modalSubjectPill}>
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Stats Cards */}
              <div className={styles.modalStatsGrid}>
                <div className={styles.modalStatCard}>
                  <strong>{selectedTutor.rating}</strong>
                  <span>Rating</span>
                </div>
                <div className={styles.modalStatCard}>
                  <strong>{selectedTutor.reviews}</strong>
                  <span>Reviews</span>
                </div>
                <div className={styles.modalStatCard}>
                  <strong>{selectedTutor.students}</strong>
                  <span>Students</span>
                </div>
              </div>

              {/* Availability Banner */}
              <div className={styles.availabilityBanner}>
                <span className={styles.availabilityDot} />
                <span>{selectedTutor.availability}</span>
              </div>

              {/* Action Buttons */}
              <div className={styles.modalActions}>
                <button type="button" className={styles.connectButton}>
                  Request a session
                </button>
                <button type="button" className={styles.messageButton}>
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default FindTutors;