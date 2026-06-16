
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
//  import styles from "../styles/ProductDetails.module.css";
import styles from  "../styles/allProducts.module.css";

const Products = ({  setCart, searchTerm = "" }) => {
  
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/products") // ❌ remove ?page=1
      .then(res => res.json())
      .then(data => {
        console.log("API DATA:", data);
  
        const formatted = data.products.map(item => ({
          id: item._id,
          name: item.title,
          price: `₹${item.price}`,
          desc: item.desc,
          img: item.image,
          badge: "Fresh",
          badgeClass: ""
        }));
  
        setProducts(formatted);
        setCursor(data.nextCursor); // ✅ IMPORTANT
        setHasMore(data.hasMore);
      })
      .catch(err => console.log(err));
  }, []);
  const handleLoadMore = async () => {
    if (!cursor) return;
  
    const res = await fetch(
      `http://localhost:3000/products?cursor=${cursor}`
    );
  
    const data = await res.json();
  
    const formatted = data.products.map(item => ({
      id: item._id,
      name: item.title,
      price: `₹${item.price}`,
      desc: item.desc,
      img: item.image,
      badge: "Fresh",
      badgeClass: ""
    }));
  
    setProducts(prev => [...prev, ...formatted]);
    setCursor(data.nextCursor); // ✅ update cursor
    setHasMore(data.hasMore);
  };
  const [sortBy, setSortBy] = useState('Newest First');
  const [priceRange, setPriceRange] = useState(200);
  const [categories, setCategories] = useState({
    'Classic Greens': true,
    'Spicy Blends': false,
    'Nutrient-Dense': false
  });

  
  // const [currentIndex, setCurrentIndex] = useState(0);
  // const productsPerLoad = 3;
  
  const navigate = useNavigate();

  
 
  const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300); // ⏱ 300ms delay
  
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, [setCart]);


  // Filter and sort products
  const filteredProducts = products.filter(product => {
    const name = product.name.toLowerCase();
    const desc = product.desc.toLowerCase();
    const searchValue = debouncedSearch.toLowerCase();

    const matchesSearch = name.includes(searchValue) || desc.includes(searchValue);

    const price = parseFloat(product.price.replace('₹', ''));
    const matchesPrice = price >= 5 && price <= priceRange;

    return matchesSearch && matchesPrice;
  }).sort((a, b) => {
    const priceA = parseFloat(a.price.replace('₹', ''));
    const priceB = parseFloat(b.price.replace('₹', ''));

    if (sortBy === 'Price: Low to High') {
      return priceA - priceB;
    } else if (sortBy === 'Price: High to Low') {
      return priceB - priceA;
    }
    return 0; // Newest First - keep original order
  });

  const handleAddToCart = async (product) => {

    try {
  
      const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
      );
  
      if (!currentUser) {
  
        alert("Please login first");
  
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
  
            productId: product.id,
  
            title: product.name,
  
            price: product.price,
  
            image: product.img
  
          })
  
        }
      );
  
      const data = await response.json();
  
      // ✅ UPDATE LOCAL CART
      const existingCart =
        JSON.parse(localStorage.getItem("cart")) || [];
  
      const existingItem = existingCart.find(
        item => item.id === product.id
      );
  
      let updatedCart;
  
      if (existingItem) {
  
        updatedCart = existingCart.map(item =>
  
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
  
        );
  
      } else {
  
        updatedCart = [
          ...existingCart,
          {
            ...product,
            quantity: 1
          }
        ];
  
      }
  
      // ✅ SAVE TO LOCALSTORAGE
      localStorage.setItem(
        "cart",
        JSON.stringify(updatedCart)
      );
  
      // ✅ UPDATE REACT STATE
      setCart(updatedCart);
  
      alert(data.message);
  
    } catch (error) {
  
      console.log(error);
  
      alert("Error adding to cart");
  
    }
  
  };
  const handleBuyNow = async (product) => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );
  
    if (!currentUser) {
  
      navigate("/login", {
        state: {
          from: "/checkout"
        }
      });
  
      return;
    }
  
    try {
  
      // clear old cart first
      await fetch(
        `http://localhost:3000/cart/clear/${currentUser._id}`,
        {
          method: "DELETE",
        }
      );
  
      // add only current product
      await fetch(
        "http://localhost:3000/cart/add",
        {
          method: "POST",
  
          headers: {
            "Content-Type":
              "application/json",
          },
  
          body: JSON.stringify({
  
            userId: currentUser._id,
  
            productId: product.id,
  
            title: product.name,
  
            price: parseFloat(
              product.price.replace("₹", "")
            ),
  
            image: product.img,
  
          }),
  
        }
      );
  
      navigate("/checkout");
  
    } catch (error) {
  
      console.log(error);
  
    }
  
  };
  
  
  //   const nextProducts = moreProducts.slice(currentIndex, currentIndex + productsPerLoad);
  //   setProducts(prev => [...prev, ...nextProducts]);
  //   setCurrentIndex(prev => prev + productsPerLoad);
  // 

 
  const handleCategoryChange = async (category) => {

    // update checkbox state
    setCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  
    try {
  
      // call backend API
      const res = await fetch(
        `http://localhost:3000/products/category/${category}`
      );
  
      // convert response to JSON
      const data = await res.json();
  
      console.log(data);
  
      // convert backend format → frontend format
      const formatted = data.map(item => ({
        id: item._id,
        name: item.title,
        price: `₹${item.price}`,
        desc: item.desc,
        img: item.image,
        badge: item.badge,
        badgeClass: item.badgeClass
      }));
  
      // update products state
      setProducts(formatted);
  
    } catch (err) {
  
      console.log(err);
  
    }
  };
  const goToProduct = (id) => {
    navigate(`/product/${id}`);
  };

  return (
  <>
    <main className={styles.container8}>

{/* SIDEBAR */}
<aside className={styles.sidebar1}>

  <div className={styles.filterSection1}>

    <h3 className={styles.filterTitle1}>

      <span
        className={`material-symbols-outlined ${styles.filterIcon1}`}
      >
        filter_list
      </span>

      Categories

    </h3>

    <div className={styles.filterList}>

      <label className={styles.filterItem}>

        <input
          type="checkbox"
          checked={categories["Classic Greens"]}
          onChange={() =>
            handleCategoryChange("Classic Greens")
          }
        />

        <span>Classic Greens</span>

      </label>

      <label className={styles.filterItem}>

        <input
          type="checkbox"
          checked={categories["Spicy Blends"]}
          onChange={() =>
            handleCategoryChange("Spicy Blends")
          }
        />

        <span>Spicy Blends</span>

      </label>

      <label className={styles.filterItem}>

        <input
          type="checkbox"
          checked={categories["Nutrient-Dense"]}
          onChange={() =>
            handleCategoryChange("Nutrient-Dense")
          }
        />

        <span>Nutrient-Dense</span>

      </label>

    </div>
  </div>

  {/* PRICE RANGE */}
  <div className={styles.filterSection}>

    <h3 className={styles.filterTitle}>
      Price Range
    </h3>

    <input
      type="range"
      min="5"
      max="200"
      value={priceRange}
      onChange={(e) =>
        setPriceRange(Number(e.target.value))
      }
      className={styles.rangeSlider}
    />

    <div className={styles.priceRangeInfo}>
      <span>₹5.00</span>
      <span>₹{priceRange}.00</span>
    </div>

  </div>

  {/* SUSTAINABLE CARD */}
  <div className={styles.promiseCard}>

    <h4>Sustainable Promise</h4>

    <p>
      All our greens are grown using 95% less water
      than traditional farming. Precision harvested
      daily.
    </p>

  </div>

</aside>

{/* PRODUCTS */}
<section className={styles.contentArea}>

  <div className={styles.productsHeader}>

    <div className={styles.productsTitle}>

      <h1>Fresh Harvest</h1>

      <p>
        Discover ultra-potent microgreens grown
        with robotic precision.
      </p>

    </div>

    {/* SORT */}
    <div className={styles.sortControls}>

      <span className={styles.sortLabel}>
        Sort By
      </span>

      <select
        className={styles.sortSelect}
        value={sortBy}
        onChange={(e) =>
          setSortBy(e.target.value)
        }
      >
        <option>Newest First</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
        <option>Nutrient Score</option>
      </select>

    </div>
  </div>

  <div className={styles.productGrid}>

    {filteredProducts.map((product) => (

      <div
        className={styles.productCard}
        key={product.id}
      >

        <div className={styles.productImageBox}>

          <img
            className={styles.productImage}
            src={product.img}
            alt={product.name}
            onClick={() =>
              goToProduct(product.id)
            }
          />

          {product.badge && (

            <span
              className={`${styles.badge} ${
                product.badgeClass
                  ? styles[product.badgeClass]
                  : ""
              }`}
            >
              {product.badge}
            </span>

          )}

        </div>

        <div className={styles.productContent}>

          <div className={styles.productInfoTop}>

            <h3 className={styles.productName}>
              {product.name}
            </h3>

            <span className={styles.productPrice}>
              {product.price}
            </span>

          </div>

          <p className={styles.productDesc}>
            {product.desc}
          </p>

          <div className={styles.productActions}>

            <button
              className={styles.btnPrimary}
              onClick={() =>
                handleAddToCart(product)
              }
            >

              <span
                className={`material-symbols-outlined ${styles.btnIcon}`}
              >
                shopping_cart
              </span>

              Add to Cart

            </button>

            <button
              className={styles.btnSecondary}
              onClick={() =>
                handleBuyNow(product)
              }
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

    ))}

  </div>

  {/* LOAD MORE */}
  {hasMore && (

    <div className={styles.loadMoreContainer}>

      <button
        className={styles.btnLoadMore}
        onClick={handleLoadMore}
      >
        Load More Products
      </button>

    </div>

  )}

</section>

</main>
    </>
  );
};

export default Products;