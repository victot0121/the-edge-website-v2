import { type ReactNode, useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "../assets/logo2.svg";
import {
  FiArrowLeft,
  FiBell,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiFileText,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiVideo,
  FiX,
} from "react-icons/fi";
import { useStudentAuth } from "../auth/useStudentAuth";
import styles from "./StudentDashboard.module.css";

type SidebarTab =
  | "Overview"
  | "Recordings"
  | "Library"
  | "Progress"
  | "Assessment"
  | "Bookings"
  | "Settings";

type RecordingCategory = "Arabic language" | "Islamic knowledge" | "Hadith";

interface BookingItem {
  id: number;
  tutorShort: string;
  tutorFull: string;
  tutorInitials: string;
  tutorStatus: string;
  tutorSubjects: string;
  tutorLocation: string;
  tutorMode: string;
  arrangement: string;
  schedule: string;
  plan: string;
  preferences: { detail: string; preference: string }[];
}

const overviewClasses = [
  {
    id: 1,
    tag: "RECORDED CLASS",
    title: "Arabic reading foundations",
    meta: "Arabic language · 8 lessons",
    status: "68% complete",
    buttonText: "Continue class",
  },
  {
    id: 2,
    tag: "RECORDED CLASS",
    title: "Everyday Islamic manners",
    meta: "Islamic knowledge · 5 lessons",
    status: "25% complete",
    buttonText: "Continue class",
  },
  {
    id: 3,
    tag: "RECORDED CLASS",
    title: "Arabic words at home",
    meta: "Arabic language · 6 lessons",
    status: "Not started",
    buttonText: "View class",
  },
];

const recordingsList = [
  {
    id: 1,
    tag: "RECORDED CLASS",
    title: "Arabic reading foundations",
    category: "Arabic language",
    date: "12th oct, 2026",
    status: "68% complete",
  },
  {
    id: 2,
    tag: "RECORDED CLASS",
    title: "Everyday Islamic manners",
    category: "Islamic knowledge",
    date: "12th oct, 2026",
    status: "25% complete",
  },
  {
    id: 3,
    tag: "RECORDED CLASS",
    title: "Arabic words at home",
    category: "Arabic language",
    date: "12th oct, 2026",
    status: "Not started",
  },
  {
    id: 4,
    tag: "RECORDED CLASS",
    title: "Arabic reading foundations",
    category: "Arabic language",
    date: "12th oct, 2026",
    status: "68% complete",
  },
  {
    id: 5,
    tag: "RECORDED CLASS",
    title: "Everyday Islamic manners",
    category: "Islamic knowledge",
    date: "12th oct, 2026",
    status: "25% complete",
  },
  {
    id: 6,
    tag: "RECORDED CLASS",
    title: "Arabic words at home",
    category: "Arabic language",
    date: "12th oct, 2026",
    status: "Not started",
  },
  {
    id: 7,
    tag: "RECORDED CLASS",
    title: "Arabic reading foundations",
    category: "Arabic language",
    date: "12th oct, 2026",
    status: "68% complete",
  },
  {
    id: 8,
    tag: "RECORDED CLASS",
    title: "Everyday Islamic manners",
    category: "Islamic knowledge",
    date: "12th oct, 2026",
    status: "25% complete",
  },
  {
    id: 9,
    tag: "RECORDED CLASS",
    title: "Arabic words at home",
    category: "Arabic language",
    date: "12th oct, 2026",
    status: "Not started",
  },
];

const recordingFilters: RecordingCategory[] = [
  "Arabic language",
  "Islamic knowledge",
  "Hadith",
];

const assessmentsList = [
  {
    id: 1,
    assessment: "Short vowels checkpoint",
    subject: "Arabic language",
    progress: "Submitted",
    result: "8 / 10",
    action: "Done",
  },
  {
    id: 2,
    assessment: "Islamic manners",
    subject: "Islamic knowledge",
    progress: "Not started",
    result: "—",
    action: "Start",
  },
];

const bookingsList: BookingItem[] = [
  {
    id: 1,
    tutorShort: "Musa Adeyemi",
    tutorFull: "Ustadh Musa Adeyemi",
    tutorInitials: "MA",
    tutorStatus: "Approved tutor",
    tutorSubjects: "Arabic · Islamic knowledge",
    tutorLocation: "Surulere, Lagos",
    tutorMode: "Online",
    arrangement: "Online",
    schedule: "Oct 30th · 16:00PM",
    plan: "Premium (individual lesson)",
    preferences: [
      { detail: "Learner", preference: "Zainab Lawal" },
      { detail: "Learning area", preference: "Arabic beginner" },
      { detail: "Format", preference: "Online · Individual lesson" },
      { detail: "Schedule", preference: "To be agreed with tutor" },
      { detail: "Billing", preference: "Monthly advance" },
      { detail: "Amount", preference: "Configured amount" },
    ],
  },
];

const sidebarItems: { label: SidebarTab; icon: ReactNode }[] = [
  { label: "Overview", icon: <FiGrid size={17} /> },
  { label: "Recordings", icon: <FiVideo size={17} /> },
  { label: "Library", icon: <FiBookOpen size={17} /> },
  { label: "Progress", icon: <FiClock size={17} /> },
  { label: "Assessment", icon: <FiFileText size={17} /> },
  { label: "Bookings", icon: <FiCalendar size={17} /> },
  { label: "Settings", icon: <FiSettings size={17} /> },
];

const StudentDashboard = () => {
  const navigate = useNavigate();
  const logout = useStudentAuth((state) => state.logout);
  const [activeTab, setActiveTab] = useState<SidebarTab>("Overview");
  const [selectedRecordingFilter, setSelectedRecordingFilter] =
    useState<RecordingCategory>("Arabic language");
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(
    null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Unable to complete the server logout.", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const filteredRecordings = useMemo(() => {
    if (selectedRecordingFilter === "Arabic language") {
      return recordingsList;
    }
    return recordingsList.filter(
      (item) => item.category === selectedRecordingFilter
    );
  }, [selectedRecordingFilter]);

  return (
    <div className={styles.layout}>
      <button
        type="button"
        className={`${styles.sidebarOverlay} ${
          mobileMenuOpen ? styles.sidebarOverlayOpen : ""
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-label="Close dashboard menu"
        tabIndex={mobileMenuOpen ? 0 : -1}
      />

      {/* Left Sidebar */}
      <aside
        id="student-dashboard-sidebar"
        className={`${styles.sidebar} ${
          mobileMenuOpen ? styles.sidebarOpen : ""
        }`}
        aria-label="Student dashboard navigation"
      >
        <div className={styles.sidebarHeader}>
          <Link to="/" className={styles.logo}>
            <div className={styles.logoMark}>
              <img src={Logo} alt="The Edge Logo" />
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoThe}>The</span>
              <strong className={styles.logoEdge}>EDGE</strong>
            </div>
          </Link>
          <button
            type="button"
            className={styles.sidebarCloseBtn}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className={styles.sidebarNav} aria-label="Dashboard sections">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={
                activeTab === item.label
                  ? styles.sidebarLinkActive
                  : styles.sidebarLink
              }
              onClick={() => {
                setActiveTab(item.label);
                setSelectedBooking(null);
                setMobileMenuOpen(false);
              }}
            >
              <span className={styles.sidebarIcon}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Right Main Area */}
      <div className={styles.mainWrapper}>
        {/* Top Navbar */}
        <header className={styles.topbar}>
          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="student-dashboard-sidebar"
          >
            {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>

          <div className={styles.topNavRight}>
            <div className={styles.topLinks}>
              <NavLink
                to="/find-tutors"
                className={({ isActive }) =>
                  isActive ? styles.activeTopLink : undefined
                }
              >
                Find a tutor
              </NavLink>
              <NavLink
                to="/student/dashboard"
                className={({ isActive }) =>
                  isActive ? styles.activeTopLink : undefined
                }
              >
                Dashboard
              </NavLink>
            </div>

            <div className={styles.topActions}>
              <button
                type="button"
                className={styles.notificationButton}
                aria-label="Notifications"
              >
                <FiBell size={19} />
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
                <FiLogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className={styles.content}>
          {/* OVERVIEW TAB */}
          {activeTab === "Overview" && (
            <>
              <div className={styles.welcomeHeader}>
                <h1>Welcome back, Sadiq</h1>
                <p>Your next step in Arabic and Islamic knowledge.</p>
              </div>

              <section className={styles.continueBanner}>
                <span className={styles.continueLabel}>
                  Continue where you left off
                </span>
                <h2>Arabic reading foundations · Lesson 4 · 18 minutes</h2>
                <button
                  type="button"
                  className={styles.continueBtn}
                  onClick={() => setActiveTab("Recordings")}
                >
                  Continue learning
                </button>
              </section>

              <section className={styles.middleGrid}>
                <div className={styles.infoCard}>
                  <h3>Your progress</h3>

                  <div className={styles.progressItem}>
                    <div className={styles.progressHeader}>
                      <span>Arabic language · 68%</span>
                    </div>
                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressFill}
                        style={{ width: "68%" }}
                      />
                    </div>
                  </div>

                  <div className={styles.progressItem}>
                    <div className={styles.progressHeader}>
                      <span>Islamic knowledge · 42%</span>
                    </div>
                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressFill}
                        style={{ width: "42%" }}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <h3>Upcoming online session</h3>
                  <p className={styles.sessionTutor}>
                    Ustadh Musa Adeyemi · Tue 18 Nov
                  </p>
                  <p className={styles.sessionMeta}>
                    16:00 WAT · Arabic conversation
                  </p>
                  <button
                    type="button"
                    className={styles.outlineBtn}
                    onClick={() => {
                      setActiveTab("Bookings");
                      setSelectedBooking(bookingsList[0]);
                    }}
                  >
                    View session
                  </button>
                </div>
              </section>

              <section className={styles.classesGrid}>
                {overviewClasses.map((course) => (
                  <article key={course.id} className={styles.classCard}>
                    <span className={styles.classTag}>{course.tag}</span>
                    <h3>{course.title}</h3>
                    <p className={styles.classMeta}>{course.meta}</p>
                    <p className={styles.classStatus}>{course.status}</p>
                    <button
                      type="button"
                      className={styles.outlineBtn}
                      onClick={() => setActiveTab("Recordings")}
                    >
                      {course.buttonText}
                    </button>
                  </article>
                ))}
              </section>
            </>
          )}

          {/* RECORDINGS TAB */}
          {activeTab === "Recordings" && (
            <>
              <div className={styles.pageTitleHeader}>
                <h1>Recordings</h1>
              </div>

              <div className={styles.filterPillsRow}>
                {recordingFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={
                      selectedRecordingFilter === filter
                        ? styles.filterPillActive
                        : styles.filterPill
                    }
                    onClick={() => setSelectedRecordingFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {filteredRecordings.length > 0 ? (
                <section className={styles.classesGrid}>
                  {filteredRecordings.map((rec) => (
                    <article key={rec.id} className={styles.classCard}>
                      <span className={styles.classTag}>{rec.tag}</span>
                      <h3>{rec.title}</h3>
                      <p className={styles.classMeta}>
                        {rec.category} · {rec.date}
                      </p>
                      <p className={styles.classStatus}>{rec.status}</p>
                      <button type="button" className={styles.outlineBtn}>
                        Watch now
                      </button>
                    </article>
                  ))}
                </section>
              ) : (
                <div className={styles.emptyTabBox}>
                  <p>
                    No recordings available in {selectedRecordingFilter} yet.
                  </p>
                  <button
                    type="button"
                    className={styles.outlineBtn}
                    onClick={() =>
                      setSelectedRecordingFilter("Arabic language")
                    }
                  >
                    Show all recordings
                  </button>
                </div>
              )}
            </>
          )}

          {/* ASSESSMENT TAB */}
          {activeTab === "Assessment" && (
            <>
              <div className={styles.welcomeHeader}>
                <h1>Assessment</h1>
                <p>Your assessment records and next checkpoints.</p>
              </div>

              <div className={styles.tableCard}>
                <div className={styles.tableWrapper}>
                  <table className={styles.assessmentTable}>
                    <thead>
                      <tr>
                        <th>Assessment</th>
                        <th>Subject</th>
                        <th>Progress</th>
                        <th>Result</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assessmentsList.map((item) => (
                        <tr key={item.id}>
                          <td className={styles.assessmentTitle}>
                            {item.assessment}
                          </td>
                          <td>{item.subject}</td>
                          <td>{item.progress}</td>
                          <td>{item.result}</td>
                          <td>
                            {item.action === "Done" ? (
                              <span className={styles.actionDone}>Done</span>
                            ) : (
                              <button
                                type="button"
                                className={styles.actionStartBtn}
                              >
                                Start
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* BOOKINGS TAB */}
          {activeTab === "Bookings" && (
            <>
              <div className={styles.welcomeHeader}>
                <h1>Bookings</h1>
                <p>Your personal tutoring arrangements.</p>
              </div>

              {!selectedBooking ? (
                /* Default Bookings Summary Table View */
                <div className={styles.tableCard}>
                  <div className={styles.tableWrapper}>
                    <table className={styles.assessmentTable}>
                      <thead>
                        <tr>
                          <th>Tutor</th>
                          <th>Arrangement</th>
                          <th>Schedule</th>
                          <th>Plan</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookingsList.map((booking) => (
                          <tr key={booking.id}>
                            <td className={styles.assessmentTitle}>
                              {booking.tutorShort}
                            </td>
                            <td>{booking.arrangement}</td>
                            <td>{booking.schedule}</td>
                            <td>{booking.plan}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {bookingsList.length > 0 && (
                    <div className={styles.bookingTableFooter}>
                      <button
                        type="button"
                        className={styles.outlineBtn}
                        onClick={() => setSelectedBooking(bookingsList[0])}
                      >
                        View details
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Detailed Booking Preferences + Approved Tutor Card View */
                <>
                  <button
                    type="button"
                    className={styles.backToBookingsBtn}
                    onClick={() => setSelectedBooking(null)}
                  >
                    <FiArrowLeft size={14} />
                    <span>Back to bookings</span>
                  </button>

                  <div className={styles.bookingDetailsGrid}>
                    {/* Left Card: Lesson preferences */}
                    <div className={styles.preferencesCard}>
                      <h3>Lesson preferences</h3>

                      <div className={styles.tableWrapper}>
                        <table className={styles.preferencesTable}>
                          <thead>
                            <tr>
                              <th>Detail</th>
                              <th>Preference</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedBooking.preferences.map((row) => (
                              <tr key={row.detail}>
                                <td className={styles.prefDetailLabel}>
                                  {row.detail}
                                </td>
                                <td className={styles.prefValueLabel}>
                                  {row.preference}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Right Card: Tutor summary */}
                    <aside className={styles.bookingTutorCard}>
                      <div className={styles.bookingTutorAvatar}>
                        {selectedBooking.tutorInitials}
                      </div>

                      <h3>{selectedBooking.tutorFull}</h3>

                      <span className={styles.approvedTutorBadge}>
                        {selectedBooking.tutorStatus}
                      </span>

                      <div className={styles.bookingTutorMeta}>
                        <p>{selectedBooking.tutorSubjects}</p>
                        <p>{selectedBooking.tutorLocation}</p>
                        <p>{selectedBooking.tutorMode}</p>
                      </div>

                      <button
                        type="button"
                        className={styles.outlineBtn}
                        onClick={() => navigate("/find-tutors")}
                      >
                        View tutor
                      </button>
                    </aside>
                  </div>
                </>
              )}
            </>
          )}

          {/* PLACEHOLDER FOR REMAINING TABS */}
          {activeTab !== "Overview" &&
            activeTab !== "Recordings" &&
            activeTab !== "Assessment" &&
            activeTab !== "Bookings" && (
              <div className={styles.emptyTabBox}>
                <h2>{activeTab}</h2>
                <p>Content for {activeTab} will appear here.</p>
              </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;