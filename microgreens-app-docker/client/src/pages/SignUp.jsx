
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import  styles from "../styles/signUp.module.css";

const Signup = () => {
    

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match");
      return;
    }

    try {

      const response = await fetch("http://localhost:3000/signup", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        })

      });

      const data = await response.json();

      if (response.ok) {

        alert("✅ Signup Successful");

        navigate("/login");

      } else {

        alert(data.message || "Signup Failed");

      }

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (
    <>

      {/* HEADER */}
      
      {/* MAIN */}
      <main className={styles.mainContent}>

  {/* LEFT SIDE */}
  <section className={styles.heroSection}>

    <div className={styles.badge}>

      <span
        className={`material-symbols-outlined ${styles.badgeIcon}`}
      >
        energy_savings_leaf
      </span>

      EST. 2026

    </div>

    <h1 className={styles.heroTitle}>

      Join the <span>Green</span> Revolution

    </h1>

    <p className={styles.heroDesc}>

      Experience precision-grown nutrients delivered
      from our digital greenhouse to your doorstep.
      Start your journey into organic precision today.

    </p>

    <div className={styles.heroImageWrapper}>

      <img
        alt="Vibrant Microgreens"
        className={styles.heroImage}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw-_T78IGoC8zB3kAMsuqzjvdO8GdvYCDCBYPpD1SNYG3jJRgP3EgKGk-nWJMmBD9bRTlPWchTYoiG-HqP6d5mExDmU-AsNNNf_90H-eNNs3l-Jc9YIICPg28rJyH0Vo3_f9Sv9QD9huLOxHPembTwfSpmm2SApHhdB0KF7pB8rFw2vdf-VoNXfziv24VcQ_CaLRXMIOxdAY_ZfivfV3Zglw78VIG3rr_UUpNR7OVcbmli6EPVQtH2a2h-LDuh5IZcmHJZGEeZpXdR"
      />

    </div>

    <div className={styles.socialProof}>

      <div className={styles.avatarGroup}>

        <img
          alt="User"
          className={styles.avatar}
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtKTORA7YrO6YsuzuT2Y66XfMNQDeTPgiONMOr_LzISwR3dtZrVfoF7t7d2zZNMh4cvvPNPdiI1B7XQJn1R8h-PGXxm6eN6MvOh0oMjcGltvTTUp2SfIaATRLPs-5xvpZtfMK-uU0SI1bXelxlmOd-IO_dmg5QOqCicE81J7BW77zoSkP4JBBx1udbdKSjRe0qb0ReccMd3BkdVY9W7wPrTJ7qYoRFLReAjDe_Wv4UA2OLh0c0q0TmPViI9-lLB9WuX6cb8oQ-akPx"
        />

        <img
          alt="User"
          className={styles.avatar}
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFgDcR4u8xXTQVCGEy64oFZhkuZ61sGDJL_PH4ptcaJnSnDraL5I2N7HhFTYjQ4XgoxEjSc6TCsPMc9LQZXJe-519EOgFg6kjTWp_qyTNGqGtFuCrUgMNRKLHlla78QWFZANBgu0a6f_BCUEEd1_Ls3BJjyC5DqHwNRfk-hOzK_fWZhk4QKfBQ3XNv7Q7O9DRY21gF52ft4s2jZjtkxVAG1gPEI4ILNo6CBeoz96OoW9s5feoZ8fFH9DjZJ1FMi2vy4VVvBZJ-71Hn"
        />

        <img
          alt="User"
          className={styles.avatar}
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnTAvvAnNg5WM70-bOSmdDUDuguduRO5fWMaChPOrH4uE3mMjHyWDnKPVgNEN2U4fCMwQxcvzk-28LYnCN8onXNSUBqPKfe0DxO53j6EUm1KQEvKbl1UJ6rksNeqU4W6F5CeGGks0AykTTiZqtbufAHFrGEh4zmANHAlScTq_on1ym-MwKrteTwP8-aJ2QTsvCs4kSbr5XNcJR3Qexymv9ldT5bGqCMuMvSDNGL9aQk3v2v7uay9AHEnRZ7Tq9RkF3A8Mh5kd-uAdQ"
        />

      </div>

      <p className={styles.socialText}>

        Joined by <strong>2,400+</strong>
        urban farmers this month.

      </p>

    </div>

  </section>

  {/* FORM */}
  <section className={styles.formContainer}>

    <div className={styles.formCard}>

      <div
        className={`${styles.blurCircle} ${styles.blur1}`}
      ></div>

      <div
        className={`${styles.blurCircle} ${styles.blur2}`}
      ></div>

      <div className={styles.formHeader}>

        <h2>Create your account</h2>

        <p className={styles.loginLink}>

          Already a member?{" "}

          <Link to="/login">
            Log in
          </Link>

        </p>

      </div>

      <form
        className={styles.formGrid}
        onSubmit={handleSubmit}
      >

        <div className={styles.formGroup}>

          <label className={styles.label}>
            Full Name
          </label>

          <input
            type="text"
            name="fullName"
            placeholder="Jane Doe"
            required
            value={formData.fullName}
            onChange={handleChange}
          />

        </div>

        <div className={styles.formRow2}>

          <div className={styles.formGroup}>

            <label className={styles.label}>
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="jane@growth.co"
              required
              value={formData.email}
              onChange={handleChange}
            />

          </div>

          <div className={styles.formGroup}>

            <label className={styles.label}>
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
            />

          </div>

        </div>

        <div className={styles.formGroup}>

          <label className={styles.label}>
            Password
          </label>

          <div className={styles.inputWrapper}>

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="••••••••••••"
              required
              value={formData.password}
              onChange={handleChange}
            />

            <span
              className={`material-symbols-outlined ${styles.passwordToggle}`}
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {
                showPassword
                  ? "visibility_off"
                  : "visibility"
              }
            </span>

          </div>

        </div>

        <div className={styles.formGroup}>

          <label className={styles.label}>
            Confirm Password
          </label>

          <input
            className={
              formData.confirmPassword &&
              formData.password !==
                formData.confirmPassword
                ? styles.inputError
                : ""
            }
            type="password"
            name="confirmPassword"
            placeholder="••••••••••••"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {
            formData.confirmPassword &&
            formData.password !==
              formData.confirmPassword && (

              <div className={styles.errorMsg}>

                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "1rem" }}
                >
                  error
                </span>

                Passwords must match

              </div>

            )
          }

        </div>

        <button
          className={styles.submitBtn}
          type="submit"
        >

          Sign Up

          <span className="material-symbols-outlined">
            arrow_forward
          </span>

        </button>

        <p className={styles.termsText}>

          By clicking Sign Up, you agree
          to our{" "}

          <Link to="/terms">
            Terms of Service
          </Link>

          {" "}and{" "}

          <Link to="/privacy">
            Privacy Policy
          </Link>

        </p>

      </form>

    </div>

  </section>

</main>
      

    </>
  );
};

export default Signup;