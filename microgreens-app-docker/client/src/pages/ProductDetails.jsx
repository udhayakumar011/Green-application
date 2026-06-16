import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "../styles/productDetails.module.css";

const ProductSection = ({ product, handleAddToCart, handleBuyNow,navigate }) => {
  return (
    <section className={styles.productDetailsContainer}>
  <div className={styles.productLayout}>

    {/* LEFT */}
    <div className={styles.productVisuals}>
      <div className={styles.imageContainer}>
        <img
          src={product.image}
          className={styles.productImage}
          alt={product.title}
        />

        <div className={styles.imageMetadata}>
          <div>
            <div className={styles.metadataLabel}>
              Growth Origin
            </div>

            <div className={styles.metadataValue}>
              Adona Farm
            </div>
          </div>

          <div className={styles.metadataRight}>
            <div className={styles.metadataLabel}>
              Harvest
            </div>

            <div className={styles.metadataValue}>
              Fresh Today
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* RIGHT */}
    <div className={styles.productDetails}>

      <nav className={styles.breadcrumb}>

        <span
          onClick={() => navigate("/products")}
          style={{ cursor: "pointer" }}
        >
          Shop
        </span>

        <span
          className={`material-symbols-outlined ${styles.breadcrumbIcon}`}
        >
          chevron_right
        </span>

        <span
          onClick={() => navigate("/products")}
          style={{ cursor: "pointer" }}
        >
          Microgreens
        </span>

        <span
          className={`material-symbols-outlined ${styles.breadcrumbIcon}`}
        >
          chevron_right
        </span>

        <span className={styles.breadcrumbCurrent}>
          {product.title}
        </span>

      </nav>

      <h1 className={styles.productTitle}>
        {product.title}
      </h1>

      <div className={styles.rating}>

        <div className={styles.stars}>

          <span
            className={`material-symbols-outlined ${styles.starFilled}`}
          >
            star
          </span>

          <span
            className={`material-symbols-outlined ${styles.starFilled}`}
          >
            star
          </span>

          <span
            className={`material-symbols-outlined ${styles.starFilled}`}
          >
            star
          </span>

          <span
            className={`material-symbols-outlined ${styles.starFilled}`}
          >
            star
          </span>

          <span
            className={`material-symbols-outlined ${styles.starFilled}`}
          >
            star_half
          </span>

        </div>

        <span className={styles.ratingCount}>
          (124 verified harvests)
        </span>

      </div>

      <p className={styles.priceTag}>
        ₹{product.price}
      </p>

      <p className={styles.productDescription}>
        {product.desc}
      </p>

      <div className={styles.actionButtons}>

        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

        <button
          className={`${styles.btn} ${styles.btnSecondary}`}
          onClick={handleBuyNow}
        >
          Buy Now
        </button>

      </div>

      <div className={styles.featureGrid}>

        <div className={styles.featureTag}>
          🚚 Same-Day Delivery
        </div>

        <div className={styles.featureTag}>
          🌱 100% Organic
        </div>

      </div>

    </div>
  </div>
</section>
  );
};

const ProductDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  // ✅ dynamic product state
  const [product, setProduct] = useState(null);

  // ✅ fetch product from backend
  useEffect(() => {

    fetch(`http://localhost:3000/products/${id}`)
      .then(res => res.json())
      .then(data => {

        console.log("PRODUCT:", data);

        setProduct(data);

      })
      .catch(err => console.log(err));

  }, [id]);

  // ✅ loading state
  if (!product) {

    return (
  
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "2rem",
          fontWeight: "700"
        }}
      >
        Loading Product...
      </div>
  
    );
  
  }

  const handleAddToCart = async () => {

    try {
  
      const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
      );
  
      if (!currentUser) {
  
        alert("Please login first");
  
        navigate("/login");
  
        return;
  
      }
  
      const response = await fetch(
        "http://localhost:3000/cart/add",
        {
          method: "POST",
  
          headers: {
            "Content-Type": "application/json"
          },
  


          body: JSON.stringify({
  
            userId: currentUser._id,
  
            productId: product._id,
  
            title: product.title,
  
            price: product.price,
  
            image: product.image
  
          })
  
        }
      );
  
      const data = await response.json();
  
      // LOCAL CART UPDATE
      let cart = JSON.parse(
        localStorage.getItem("cart")
      ) || [];
  
      const existing = cart.find(
        item => item.id === product._id
      );
  
      if (existing) {
  
        existing.quantity += 1;
  
      } else {
  
        cart.push({
          _id: product._id,
          title: product.title,
          image: product.image,
          price: product.price,
          desc: product.desc,
          quantity: 1
        });
      }
  
      localStorage.setItem(
        "cart",
        JSON.stringify(cart)
      );
  
      alert(data.message);
  
    } catch (error) {
  
      console.log(error);
  
      alert("Error adding to cart");
  
    }
  
  };

  const handleBuyNow = async () => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );
  
    if (!currentUser) {
  
      navigate("/login");
  
      return;
  
    }
  
    await handleAddToCart();
  
    navigate("/checkout");
  
  };

  return (
    <main>

      <ProductSection
        product={product}
        handleAddToCart={handleAddToCart}
        handleBuyNow={handleBuyNow}
        navigate={navigate}
      />

      

    </main>
  );
};

export default ProductDetails;