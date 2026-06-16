import React from "react";
import styles from "../styles/style.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>

      <div className={styles.footerTop}>

        {/* LOGO SECTION */}
        <div className={styles.footerLogoBox}>

          <a className={styles.logo} href="#">
            Adona's Microgreens
          </a>

          <p>
            © 2026 Adona's Microgreens. Cultivating Precision.
          </p>

        </div>

        {/* NAV LINKS */}
        <nav className={styles.footerNav}>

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
        <div className={styles.socialBtns}>

          <a
            className={styles.socialBtn}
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
            className={styles.socialBtn}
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

      <div className={styles.footerBottom}></div>

    </footer>
  );
};

export default Footer;