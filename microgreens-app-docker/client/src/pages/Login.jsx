import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import  styles from "../styles/login.module.css";

const Login = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:3000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      setLoading(false);

      if (!response.ok) {
        alert(data.message || "❌ Login failed");
        return;
      }

      // save user
      localStorage.setItem(
        "currentUser",
        JSON.stringify(data.user)
      );
      
      localStorage.setItem(
        "token",
        data.token
      );

      alert("✅ Login successful!");

      navigate(
        location.state?.from || "/"
      );

    } catch (error) {

      console.log(error);

      setLoading(false);

      alert("❌ Server error");

    }
  };

  return (
    <>
      {/* LEAF IMAGES */}
      <img
  alt=""
  className={`${styles.leafBg} ${styles.leafTop}`}
  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2sps46oMYp2SYu6ApBV9faWJnwz6NmKk95I_38Gml1SWad_5_LSPPVMt6YlK43_I-B-2qGi8YYf3WI8NHmgAZ90fqqJVbV1y4pU-_8Be8ZCqFaSrv2CF_6gO-EgEAYBRnNqoztd9q4B7_rZtoCg60EUmipvX8wsk35PIPKvzW2Utm-b9lR8qSSQpiNtolI6LOu9UrO5GAojCTfFoJdgZVABt1eBAaCsc9X7FB2zOE-eaaKq_XAYlaZbSZMS6ciwprLgbODvknNv6D"
/>

<img
  alt=""
  className={`${styles.leafBg} ${styles.leafBottom}`}
  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCciE6Yr2X6CDmmREHPXyqlfENCuK8IeSv4oUfkovds1divxMf7jMpdgSzwP2HPZ0Iwnm3cHsKBkyIsii63eXvoGksq_xJGlnESpXzeqpgPDUDjmpDEx2CwhTMIp1diwp84IDfdGxwIWwAqkDhKfjjbxt5P56VksMeJOJJfcD8vFhb24FTW9A9wSNQGaTQmoFhRoSKCwRc_NPxV5SVW1wny2S8BzIvfeQjiQAfNyNRCHTBy_7ZR-UjnhrlhMI8yUqZHCmDoKhybpngv"
/>

      <main>

      <div className={styles.loginCard}>

<header className={styles.loginHeader}>
  <h1>Welcome Back</h1>

  <p>
    Enter your details to manage your greens.
  </p>
</header>

<form onSubmit={handleLogin}>

  {/* EMAIL */}
  <div className={styles.formGroup}>

    <div className={styles.labelRow}>
      <label>Email Address</label>
    </div>

    <div className={styles.inputWrapper}>

      <span className="material-symbols-outlined">
        mail
      </span>

      <input
  className={styles.input}
  type="email"
  placeholder="name@example.com"
  required
  value={email}
  onChange={(e) =>
    setEmail(e.target.value)
  }
/>

</div>
</div>

            {/* PASSWORD */}
            <div className={styles.formGroup}>

  <div className={styles.labelRow}>

    <label>Password</label>

    <a
      className={styles.forgotLink}
      href="#"
    >
      Forgot?
    </a>

  </div>

  <div className={styles.inputWrapper}>

    <span className="material-symbols-outlined">
      lock
    </span>

    <input
      className={styles.input}
      type="password"
      placeholder="••••••••"
      required
      value={password}
      onChange={(e) =>
        setPassword(e.target.value)
      }
    />

  </div>
</div>

            {/* REMEMBER */}
            <div className={styles.rememberMe}>

<input
  id="remember"
  type="checkbox"
/>

<label htmlFor="remember">
  Keep me signed in
</label>

</div>

            {/* BUTTON */}
            <button
  className={styles.btnLogin}
  type="submit"
>
  {
    loading
      ? "Authenticating..."
      : "Login to Dashboard"
  }
</button>
          </form>

          {/* SIGNUP */}
          <div className={styles.signupPrompt}>

  New to Adona's?{" "}

  <Link to="/signup">
    Create an Account
  </Link>

</div>

        </div>

      </main>
    </>
  );
};

export default Login;