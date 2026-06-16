import React from "react";

import styles from "../styles/style.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>

      <div className={styles.footer-top"]}>

        {/* LOGO SECTION */}
        <div className={styles["footer-logo-box"]}>

          <a className={styles.logo} href="#">
            Adona's Microgreens
          </a>

          <p>
            © 2026 Adona's Microgreens. Cultivating Precision.
          </p>

        </div>

        {/* NAV LINKS */}
        <nav className={styles["footer-nav"]}>

          <a href="aboutus.html">
            About Us
          </a>

          <a href="contact.html">
            Contact
          </a>

          <a href="privacy.html">
            Privacy Policy
          </a>

          <a href="terms.html">
            Terms of Service
          </a>

        </nav>

        {/* SOCIAL BUTTONS */}
        <div className={styles["social-btns"]}>

          <a
            className={styles["social-btn"]}
            href="https://mail.google.com/mail/u/0/#inbox?compose=CllgCJfrtRsrSpDxjnXDfPrvtfGsslGtrdsTxCkkLGnClQqsrsxqhDnbRqsQThJtFBcTZxcbnBB"
          >

            <span
              className="material-symbols-outlined"
              style={{ fontSize: "16px" }}
            >
              mail
            </span>

          </a>

          <a
            className={styles["social-btn"]}
            href="#"
          >

            <span
              className="material-symbols-outlined"
              style={{ fontSize: "16px" }}
            >
              share
            </span>

          </a>

        </div>

      </div>

      <div className={styles["footer-bottom"]}></div>

    </footer>
  );
};

export default Footer;