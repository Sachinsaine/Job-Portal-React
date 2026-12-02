/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import styles from "./loader.module.css";

const STEPS = [
  [0, "Connecting to job listings"],
  [35, "Matching roles to you"],
  [70, "Almost ready"],
];

export default function Loader({
  loading = true,
  progress,
  title = "Loading jobs",
}) {
  const [pct, setPct] = useState(0);
  const [visible, setVisible] = useState(true);
  const [hidden, setHidden] = useState(false);

  // Simulated progress: eases toward 90% while loading, finishes when done.
  useEffect(() => {
    if (typeof progress === "number") return;
    const id = setInterval(() => {
      setPct((p) => {
        if (loading) return p >= 90 ? p : p + Math.max(0.4, (90 - p) / 20);
        return Math.min(100, p + Math.max(2, (100 - p) / 6));
      });
    }, 60);
    return () => clearInterval(id);
  }, [loading, progress]);

  const value = Math.round(
    typeof progress === "number" ? Math.min(100, Math.max(0, progress)) : pct,
  );

  // Fade out once complete.
  useEffect(() => {
    if (value >= 100 && !loading) {
      const t1 = setTimeout(() => setHidden(true), 400);
      const t2 = setTimeout(() => setVisible(false), 800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    setHidden(false);
    setVisible(true);
  }, [value, loading]);

  if (!visible) return null;

  const message = [...STEPS].reverse().find(([from]) => value >= from)[1];

  return (
    <div
      className={`${styles.overlay} ${hidden ? styles.hidden : ""}`}
      role="status"
      aria-live="polite"
      aria-busy={loading}
    >
      <div className={styles.loader}>
        <div className={styles.orb}>
          <div className={styles.ring} />
          <div className={styles.orbit} />
          <div className={styles.count}>
            {value}
            <small>%</small>
          </div>
        </div>

        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{message}</p>

        <div className={styles.bar}>
          <span style={{ width: `${value}%` }} />
        </div>
      </div>
    </div>
  );
}
