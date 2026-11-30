import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  FiArrowLeft,
  FiArrowRight,
  FiClock,
  FiMail,
  FiShield,
} from "react-icons/fi";
import { FiCheckCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";

import styles from "./forgotPassword.module.css";
import logo from "../../assets/logo.svg";

const forgotSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
});

const RESEND_SECONDS = 30;

export const ForgotPassword = () => {
  const [sentTo, setSentTo] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotSchema),
  });

  // Countdown for the "Resend" button
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const sendResetLink = async (email) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/forgot-password`,
        {
          method: "POST",
          headers: { "Content-type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Could not send reset link");
        return false;
      }

      return true;
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again.");
      return false;
    }
  };

  const onSubmit = async (data) => {
    const ok = await sendResetLink(data.email);

    if (ok) {
      setSentTo(data.email);
      setCooldown(RESEND_SECONDS);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;

    const ok = await sendResetLink(sentTo);

    if (ok) {
      toast.success("Reset link sent again");
      setCooldown(RESEND_SECONDS);
    }
  };

  const handleUseDifferentEmail = () => {
    setSentTo("");
    setCooldown(0);
  };

  return (
    <main className={styles.forgotPage}>
      <div className={styles.forgotContainer}>
        <section className={styles.forgotContent}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>
              <img src={logo} alt="" />
            </span>
          </div>

          <div className={styles.heading}>
            <span className={styles.sectionLabel}>ACCOUNT RECOVERY</span>

            <h1>
              Locked out?
              <span>We'll get you</span>
              back in.
            </h1>

            <p>
              Enter the email you signed up with and we'll send you a secure
              link to choose a new password. You'll be back to tracking your
              applications in minutes.
            </p>
          </div>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>
                <FiMail />
              </span>

              <div>
                <strong>Check your inbox</strong>
                <span>The reset link goes straight to your email.</span>
              </div>
            </div>

            <div className={styles.feature}>
              <span className={styles.featureIcon}>
                <FiClock />
              </span>

              <div>
                <strong>Quick and secure</strong>
                <span>Reset links expire, so only you can use them.</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.forgotCard}>
          {sentTo ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>
                <FiCheckCircle />
              </span>

              <div className={styles.cardHeader}>
                <h2>Check your email</h2>

                <p>
                  If an account exists for <strong>{sentTo}</strong>, we've sent
                  a link to reset your password.
                </p>
              </div>

              <div className={styles.tip}>
                <FiMail />

                <span>
                  Can't find it? Check your spam folder, or request another link
                  below.
                </span>
              </div>

              <button
                type="button"
                className={styles.loginButton}
                onClick={handleResend}
                disabled={cooldown > 0}
              >
                {cooldown > 0 ? `Resend link in ${cooldown}s` : "Resend link"}
              </button>

              <button
                type="button"
                className={styles.textButton}
                onClick={handleUseDifferentEmail}
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              <div className={styles.cardHeader}>
                <span className={styles.mobileLabel}>JOBTRACK ACCOUNT</span>

                <h2>Forgot password?</h2>

                <p>
                  Enter your email address and we'll send you a link to reset
                  it.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email address</label>

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    {...register("email")}
                  />

                  {errors.email && (
                    <span className={styles.error}>{errors.email.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className={styles.loginButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send reset link"}
                  {!isSubmitting && <FiArrowRight />}
                </button>
              </form>
            </>
          )}

          <div className={styles.divider}>
            <span>Remembered it?</span>
          </div>

          <Link to="/signin" className={styles.signupButton}>
            <FiArrowLeft />
            Back to sign in
          </Link>

          <div className={styles.security}>
            <FiShield />

            <span>
              For your security, we never reveal whether an email is registered.
            </span>
          </div>
        </section>
      </div>
    </main>
  );
};
