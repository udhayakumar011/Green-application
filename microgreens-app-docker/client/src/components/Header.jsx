import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../styles/style.module.css";

function Header({
  searchInput,
  setSearchInput,
  setSearchTerm,
}) {

  const navigate = useNavigate();

  const handleChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleSearch = () => {

    if (!searchInput.trim()) return;

    setSearchTerm(searchInput);

    setSearchInput("");

    navigate("/products");

  };

  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  return (

    <header className={styles.header}>

      <Link
        to="/"
        className={styles.logo}
      >
        Adona's Microgreens
      </Link>

      <nav className={styles.nav}>

        <Link
          to="/"
          className={styles.navLink}
        >
          Home
        </Link>

        <Link
          to="/products"
          className={styles.navLink}
        >
          Products
        </Link>

        <Link
          to="/cart"
          className={styles.navLink}
        >
          Cart
        </Link>

      </nav>

      <div className={styles.headerActions}>

        <div className={styles.searchBar}>

          <span className="material-symbols-outlined">
            search
          </span>

          <input
            type="text"
            placeholder="Search greens..."
            value={searchInput}
            onChange={handleChange}
            onKeyDown={(e) => {

              if (e.key === "Enter") {
                handleSearch();
              }

            }}
            style={{
              background: "transparent",
              backgroundColor: "transparent",
              WebkitBoxShadow: "0 0 0 1000px #b8f6d3 inset",
              WebkitTextFillColor: "#003623",
            }}
          />

          <button onClick={handleSearch}></button>

        </div>

        {
          user ? (

            <div
              className={styles.userGreeting}
              onClick={() => navigate("/dashboard")}
            >
              Hello, {user.name}
            </div>

          ) : (

            <Link to="/login">

              <button className={styles.iconBtn}>

                <span className="material-symbols-outlined">
                  account_circle
                </span>

              </button>

            </Link>

          )
        }

      </div>

    </header>

  );
}

export default Header;