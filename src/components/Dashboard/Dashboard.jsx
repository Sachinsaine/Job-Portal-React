import { useContext, useState } from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiDollarSign,
  FiMapPin,
} from "react-icons/fi";
import "../../../src/index.css";

import styles from "./dashboard.module.css";
import { JobContext } from "../../context/JobContext";
import { Link } from "react-router-dom";
import Loader from "../Loader/Loader";

export const Dashboard = () => {
  const { loading, user, appliedJobs } = useContext(JobContext);

  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) {
    return <Loader />;
  }

  // const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className={styles.dashboard}>
      <aside
        className={`${styles.sidebar} ${
          sidebarOpen ? styles.sidebarOpen : styles.sidebarClosed
        }`}
      >
        <div className={styles.sidebarHeader}>
          {sidebarOpen && <h2>Filters</h2>}

          <button
            className={styles.toggleButton}
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            {sidebarOpen ? <FiChevronLeft /> : <FiChevronRight />}
          </button>
        </div>

        <div className={styles.filterList}>
          <button className={styles.filterItem}>
            <FiBriefcase />
            {sidebarOpen && <span>Job Type</span>}
          </button>

          <button className={styles.filterItem}>
            <FiClock />
            {sidebarOpen && <span>Experience</span>}
          </button>

          <button className={styles.filterItem}>
            <FiMapPin />
            {sidebarOpen && <span>Location</span>}
          </button>

          <button className={styles.filterItem}>
            <FiDollarSign />
            {sidebarOpen && <span>Salary</span>}
          </button>
        </div>
      </aside>

      <main className={styles.jobs}>
        <div>
          <h1>Welcome back, {user?.name || "Welcome, User!"}</h1>{" "}
          <p>
            Find roles, apply in one click and follow every application from
            here.
          </p>
          <div>
            {/* <Link to="/jobspage" className={styles.btnFind}>
              Find jobs
            </Link> */}
            <button>
              <Link to="/jobspage">Find jobs</Link>
            </button>
            <button>
              <Link to="/myapplicatoins">My applications</Link>
            </button>
          </div>
        </div>
        <h5>Recent applications</h5>
        {appliedJobs.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <FiBriefcase />
            </div>

            <h2>No applications yet</h2>

            <p>
              You haven't applied to any jobs yet. Explore available
              opportunities and take the next step in your career.
            </p>

            <Link to="/jobspage" className={styles.browseButton}>
              Browse Jobs <FiArrowRight />
            </Link>
          </div>
        ) : (
          appliedJobs.map((job) => (
            <div key={job._id} className={styles.jobCard}>
              <div>
                <div>
                  <h2>{job.jobTitle}</h2>
                  <p>{job.company} . 2 days ago</p>
                </div>
                <div>
                  <button>Applied</button>
                </div>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};
