import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/style.module.css";

function Home() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    console.log("Cart:", updatedCart);
  };

  const navigate = useNavigate();

  return (
    <>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Fresh from our Greenhouse</span>

          <h1 className={styles.heroTitle}>
            Precision Growth <br />
            <span className={styles.italic}>Raw Nutrition.</span>
          </h1>

          <p className={styles.heroDescription}>
            Experience the peak of botanical potency. Our microgreens are
            cultivated in a tech-optimized environment.
          </p>

          <div className={styles.btnGroup}>
            <button
              className={`${styles.btn} ${styles.btnPrimary}`}
              onClick={() => navigate("/products")}
            >
              Shop Now
            </button>

            <button className={`${styles.btn} ${styles.btnOutline}`}>
              Our Process
            </button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.imageStack}>
            <div className={`${styles.stackImg} ${styles.imgTop}`}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAy63E_qq_jhzMavEQXgwU-p7oUYftg8kRw1IfCjWBPoMddPI-nGthjZjPsjAcInsUJFQnFYOlJm18edKCYdZDY83Izbz33fZ1iew_unHtasLQUWeH2HcM3MnYAGN2q6NuernyvWaKXLMY8ElWpx0JFuOAnKK1ynUvuYkSAXZ3e5Rxjj716r0UV6Y7TCjUngJ0IsW38ARYgv04sytH_wwzpvC5W1T_hEGUinAGmJyE6nBEFnS8XOmfBULKSyDkURUO9RMKn4xhiGDv"
                alt="Microgreens top"
              />
            </div>

            <div className={`${styles.stackImg} ${styles.imgBottom}`}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP5miD5yV2S8arzD4o7KDUm4kO_NiIwIXnNfb_G5fOrYD_ij5Cwz3L6-ofi8obf3UUdn1wchSket-Z-_NE6teiTMsjA8djDZQw__ml_QD8R12rDXIft6RMrIiL5EDjXMQBe8AzSipDg32TE8Q1p39W9YyxrjAumYxvQ9wkZqO7htkY1pc5wijCLdg-ZQhhnWn6J6uuYa0zG8d6oBAdfQeaygQYWy7ghotaEdybmpSvPjbIo9da2fwgYgMMHMIFq2LmEbNrr5byct-W"
                alt="Microgreens bottom"
              />
            </div>
          </div>

          <div className={styles.bgBlob}></div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionTag}>Curated Collections</span>
            <h2 className={styles.sectionTitle}>Browse by Variety</h2>
          </div>

          <a className={styles.textLink} href="#">
            View all{" "}
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>

        {/* FIX: All 4 cards are now INSIDE the bentoGrid div */}
        <div className={styles.bentoGrid}>

          {/* Broccoli — spans 2 cols */}
          <div className={`${styles.cardBento} ${styles.span2}`}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjlzW9GqRgdScioPjA0N2bmJBGmQFeSQ2rG-Zcy1b-6FXV6AKPUUe3oWUJPbGlQi8PVjM4pfDf0706O8r2q_VWJ2KU_eY4a63n-AXGvyLAJpfudkl3lSUC-_u_5KJ9QfnsoHdkyQtCqWc8go_KFGRpc7SJfvLu9Ve8cIJcTlvoZfdnyw77dK_g2R_DiDBWynIe5urN83BmEsClBZrOwQRJnU_SUUywOl-a6Ol_rzJwVE7mZUZJN9URnle2K2GLFS4uPbJcXWP4YRlp"
              alt="Broccoli"
            />
            <div className={styles.cardOverlay}>
              <h4>Broccoli</h4>
              <p>Sulforaphane powerhouse for daily vitality.</p>
            </div>
          </div>

          {/* Sunflower — FIX: now inside bentoGrid */}
          <div className={styles.cardBento}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMURTI228eTKY_IsloWn5l7-UDHfDVAi3dDuRsNiz_EEkkaSrg8NdUaiMqIHcXwhU8OJT0_SeKxYqVzr-NJGPmuLgO7F1cOUhneIV4rO9sxgOF56rlRkwzG8498f2FT6dQOa9GrLTuQ8iwD3D9aLHDbrSB6K-0SZ158TJnkba74YWKtXO-LG5ZJhV3OLM5jjU3g1yEYIUOmFb3NpdvudHIr0-t-NR59gViwUy8ostUe5HsXg2AQlhQJLnWBresgsqaixDaqCuEA6iC"
              alt="Sunflower"
            />
            <div className={styles.cardOverlay}>
              <h4>Sunflower</h4>
              <p>Nutty & crisp profile.</p>
            </div>
          </div>

          {/* Pea — FIX: now inside bentoGrid */}
          <div className={styles.cardBento}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI6EiFCeNerCKd9cAhFFjG5bKytOsl5ND3qNYDdcBUiTOGeMWbpTvUySpiVkxQvUlMJZY4hJokOsdY2Xb9ALVi9ZVTahg2UWHCdb5DhKD3ESunjym1kgiaJDmerZRt72Ob-ai97b_hLBXdOinq2fUJMZj4dyI6ejEEcRlj8lHp6LPk1MeMhz-cAZqNZ89ZSTNwF4Px-A2HfNX2aPn1OaXxkKAHb1dr7oF7imFfyzguXz73rQsX6KiJ-pZe-piCQGjSOGJaCiBKE-X5"
              alt="Pea"
            />
            <div className={styles.cardOverlay}>
              <h4>Pea</h4>
              <p>Sweet & tender shoots.</p>
            </div>
          </div>

          {/* Radish — spans 4 cols */}
          <div className={`${styles.cardBento} ${styles.span4}`}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaS63Szy2f3AxpEhPQXwaqgB4ANV3J6URsttIp3gPz86J5OGn0kNvrgrUGp9_V_RmjVivv06pPhgi5NYh7gP2VR44jr8--0WCO-B3AUyoDPB3iKHXSJrbC_Jryq-HaSB5TkFvdEKiIrmQ24y6P47UV92ArpVEiG8Z5TCWriD2Z0OC9TC5SZagavEgzxRKmDd4Wz7aOXHJDRhwRtpXHyOrPPzG9Y0IHMUHO76sdLrlIzvD5vCC5PIFF8f1b9aVyOmkKcseaukoj2f5I"
              alt="Radish"
            />
            <div className={styles.cardOverlay}>
              <h4 style={{ fontSize: "2rem" }}>Radish</h4>
              <p style={{ maxWidth: "300px" }}>
                A spicy kick of color and digestive enzymes to elevate any
                plate.
              </p>
              <a
                className={styles.textLink}
                href="#"
                style={{
                  color: "white",
                  borderBottom: "1px solid white",
                  width: "fit-content",
                  marginTop: "1rem",
                }}
              >
                Explore Collection
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      {/* FIX: use styles.bgLight (matches CSS) wrapped around a section with padding */}
      <div className={styles.bgLight}>
        <section className={styles.section}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 className={styles.sectionTitle}>Harvest Highlights</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
              Selected by our growers for peak nutrient bioavailability this
              week.
            </p>
          </div>

          <div className={styles.productsGrid}>
            {/* Product 1 */}
            <div className={styles.productCard}>
              <div className={styles.productImgWrapper}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgiZDSxX-ZXrkXa2fLQsgAXTvIqLkf0HpxBW8ezAJhPtRXLNu1amnr6KlUWwuooBwXCo-awA6kr2YGNuWcFahJP5ZqwgFBcQGvY_3Ql9uv8sGp_FIkUXpRaw3HoLXM8tsfoaIlHyH9T8J0TS0qUCtzjw8Lgu3CFnARdAdeG19LyPaKJpT4YpROzESMUULkXM1XNtnAZhoSztAroLIgk3--IGt3rswUKdxhkmDo5yPn34g6Ac1W_G7OfHCojrjYM0iKgqh56lUtEtiQ"
                  alt="Broccoli"
                />
                <span className={styles.productBadge}>BEST SELLER</span>
              </div>
              <div className={styles.productInfo}>
                <h4 className={styles.productTitle}>Vitality Broccoli</h4>
                <p className={styles.productDesc}>
                  A high-potency sprout rich in sulforaphane.
                </p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>$12.99</span>
                  <button
                    className={styles.addBtn}
                    onClick={() =>
                      handleAddToCart({ name: "Vitality Broccoli", price: 12.99 })
                    }
                  >
                    <span className="material-symbols-outlined">
                      add_shopping_cart
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className={styles.productCard}>
              <div className={styles.productImgWrapper}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeOnl8Ea9u5S7zQWyrbRHswpQGo_buFUeLSKBUMlK2CmnAvnI6nJPHXPC-_P9x7t3rj8yNxmAk7GnweXdkWEjmkFj8Jn4yak-b7aZpCn8FsLMtPsxC7Ha2noUXF5c9sjxTaROmyZ6LxOCLiJ4anHM7cHElsVoAYFgdcTSLgFXmiIPZeRl9q7dH0R8y0s326Kr9N7gGbLa39IR7craSAn2bHh-utao25MP6kvT6pQcSEb9rxmcfjQLYwSsT7espTkYL_4VULNdz99dU"
                  alt="Sunflower"
                />
              </div>
              <div className={styles.productInfo}>
                <h4 className={styles.productTitle}>Sun-Kissed Shoots</h4>
                <p className={styles.productDesc}>
                  Hearty sunflower microgreens.
                </p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>$10.50</span>
                  <button
                    className={styles.addBtn}
                    onClick={() =>
                      handleAddToCart({ name: "Sunflower", price: 10.5 })
                    }
                  >
                    <span className="material-symbols-outlined">
                      add_shopping_cart
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className={styles.productCard}>
              <div className={styles.productImgWrapper}>
                <img
                  alt="Radish Microgreens"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmRd0hkH16OeKc6Dbzxwl7B5BfGrNbh9snsgipRPzMEC8cdVAWhhRIYl63rzDSIo1MNKaftuOYud0yP5gigbcMpXZCcAWsVROaHFEWSbiVf3nRjtQzTm6R8W8yzBUghRbeI0YDZny1xIOUgDMwxD7RDErz5Sw9oF48eEtvti6AttHnTBx2uJSXpI30YiLMjodefy3EjHCCdf3_QLSD3bNwhC07dC-vhw0xg6A7wL5oCwF1u2VWZH1fCRLByt3ZL3pnS-fvdKqpmpqd"
                />
              </div>
              <div className={styles.productInfo}>
                <h4 className={styles.productTitle}>Crimson Radish</h4>
                <p className={styles.productDesc}>
                  Zesty, peppery notes with a stunning purple stem.
                </p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>$11.25</span>
                  <button
                    className={styles.addBtn}
                    onClick={() =>
                      handleAddToCart({ name: "Crimson Radish", price: 11.25 })
                    }
                  >
                    <span className="material-symbols-outlined">
                      add_shopping_cart
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product 4 */}
            <div className={styles.productCard}>
              <div className={styles.productImgWrapper}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBERV3lnjb9BYLjpn-ThSk8J-gEuqpgnqHoMX_jyHNfTAP5LbhrFbGqmzw-8p3kxJrsPRw-ghCgtOJsvw98vUnH8tfI8RJ-qcKj961QlN1oXPL4ZQPx5orhx5GhjqmqBRDiDf6WaBHVY0oHMZDifT4n9GfrEh0xYqBXKclgx6LBCFYVoeq9CyHRoIVl3FtNxalQq7dMJJS1KnnTjR_4v7aul4Pe-4ec_wdoz9wUf0YHwU8c0_FXGU1fLQNeBjiThpPhtkYCzan6luvI"
                  alt="Mix"
                />
                <span
                  className={styles.productBadge}
                  style={{ background: "#006576" }}
                >
                  LIMITED
                </span>
              </div>
              <div className={styles.productInfo}>
                <h4 className={styles.productTitle}>Growth Medley</h4>
                <p className={styles.productDesc}>
                  Our custom blend of seasonal favorites.
                </p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>$15.00</span>
                  <button
                    className={styles.addBtn}
                    onClick={() =>
                      handleAddToCart({ name: "Growth Medley", price: 15.0 })
                    }
                  >
                    <span className="material-symbols-outlined">
                      add_shopping_cart
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== BENEFITS ===== */}
      <section className={styles.section}>
        <div className={styles.benefitsGrid}>
          {/* LEFT CONTENT */}
          <div className={styles.benefitsContent}>
            <h2
              className={styles.heroTitle}
              style={{ fontSize: "3rem", marginBottom: "2rem" }}
            >
              The Bioavailable <br />
              <span style={{ color: "var(--primary)" }}>Breakthrough</span>
            </h2>

            <div className={styles.benefitItem}>
              <div className={styles.benefitIcon}>
                <span className="material-symbols-outlined">bolt</span>
              </div>
              <div>
                <h4 className={styles.benefitTitle}>40x Nutrient Density</h4>
                <p className={styles.benefitDesc}>
                  Microgreens contain up to 40 times higher concentrations of
                  vitamins and carotenoids than their mature counterparts.
                </p>
              </div>
            </div>

            <div className={styles.benefitItem}>
              <div className={styles.benefitIcon}>
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  eco
                </span>
              </div>
              <div>
                <h4 className={styles.benefitTitle}>Zero Pesticides</h4>
                <p className={styles.benefitDesc}>
                  Grown in our sealed indoor greenhouse, we use pure water and
                  organic light to ensure absolute purity in every harvest.
                </p>
              </div>
            </div>

            <div className={styles.benefitItem}>
              <div className={styles.benefitIcon}>
                <span className="material-symbols-outlined">science</span>
              </div>
              <div>
                <h4 className={styles.benefitTitle}>Precision Cultivation</h4>
                <p className={styles.benefitDesc}>
                  Our AI-monitored growth cycles track every lumen and drop of
                  water to reach the biological peak of each variety.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className={styles.benefitsVisual}>
            <div className={styles.benefitsImgContainer}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqai_DenfpvcF2xVYJ36QGbysRC94gQLH1rI-mvOO02FpXF50hW3gD2qQrOrMtwJWWZ50a4DmElfdLj7iB-O198N6UNesRoPlDcvc2BR889D60jch5v1ojYJr-WphNvWJQU9yhHh7Ds07Ph-iSmsXnd3PPTmuodRx3KDYeA-1SlNsuXsIrViFmtrppITmifAQuKVnzJV9SnqWCMsQvbhNimF9r-KB46dczktuWUTw-Undj8h_vbcUAAM_kKwztaQSOwSQG5zjKkR6b"
                alt="Kitchen Prep"
              />
            </div>

            <div className={styles.floatingCard}>
              <div className={styles.statVal}>98%</div>
              <div className={styles.statBar}>
                <div className={styles.statProgress}></div>
              </div>
              <p className={styles.statLabel}>Purity Rating</p>
              <p className={styles.statSub}>
                Independent lab verified for zero contaminants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GREENHOUSE TICKER ===== */}
      <section className={styles.tickerSection}>
        <div className={styles.tickerCard}>
          <div className={styles.tickerHeader}>
            <h5>Live Greenhouse Status: Batch #4202</h5>
            <div className={styles.liveIndicator}>
              <span className={styles.pulseDot}></span>
              LIVE
            </div>
          </div>

          <div className={styles.progressItem}>
            <div className={styles.progressLabel}>
              <span>Broccoli Cycle</span>
              <span>85% (Harvest in 2 days)</span>
            </div>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: "85%" }}
              ></div>
            </div>
          </div>

          <div className={styles.progressItem}>
            <div className={styles.progressLabel}>
              <span>Pea Shoot Cycle</span>
              <span>42% (Early growth)</span>
            </div>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: "42%" }}
              ></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
