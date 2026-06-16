import styles from "../styles/cart.module.css";
import React, { useEffect, useState } from "react";


const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  const user = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    if (!user?._id) return;
    fetchCart();
  }, [user?._id]);

  const fetchCart = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/cart/${user._id}`
      );

      const data = await res.json();

      setCartItems(data);
    } catch (error) {
      console.log(error);
    }
  };

  const increaseQty = async (id, quantity) => {
    await fetch(`http://localhost:3000/cart/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quantity: quantity + 1,
      }),
    });

    fetchCart();
  };

  const decreaseQty = async (id, quantity) => {
    if (quantity <= 1) return;

    await fetch(`http://localhost:3000/cart/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quantity: quantity - 1,
      }),
    });

    fetchCart();
  };

  const removeItem = async (id) => {
    await fetch(`http://localhost:3000/cart/delete/${id}`, {
      method: "DELETE",
    });

    fetchCart();
  };

  const subtotal = cartItems.reduce(
    (acc, item) => {
      const price =
        typeof item.price === "string"
          ? parseFloat(item.price.replace("₹", ""))
          : item.price;
  
      return acc + price * item.quantity;
    },
    0
  );

  const shipping = 5.99;
  const tax = 3.2;

  const total = subtotal + shipping + tax;

  return (
    <>
        <div className={styles.cartPage}>
  <div className={styles.cartPageHeader}>
    <h1>Your Harvest</h1>

    <p className={styles.cartSubtitle}>
      You have {cartItems.length} products ready for checkout.
    </p>
  </div>

  <div className={styles.cartLayoutGrid}>
    
    {/* LEFT SIDE */}
    <div className={styles.cartList1}>
      {cartItems.map((item) => (
        <div className={styles.cartItem1} key={item._id}>
          
          <div className={styles.itemImage}>
            <img
              src={item.image}
              alt={item.title}
            />
          </div>

          <div className={styles.itemInfo}>
            
            <div>
              <div className={styles.itemHeader}>
                
                <div>
                  <h2 className={styles.itemTitle}>
                    {item.title}
                  </h2>

                  <p className={styles.itemMeta}>
                    Organic Microgreens
                  </p>
                </div>

                <button
                  className={styles.removeBtn}
                  onClick={() =>
                    removeItem(item._id)
                  }
                >
                  ✕
                </button>

              </div>
            </div>

            <div className={styles.itemControls}>
              
              <div className={styles.quantitySelector}>
                
                <button
                  className={styles.qtyBtn}
                  onClick={() =>
                    decreaseQty(
                      item._id,
                      item.quantity
                    )
                  }
                >
                  -
                </button>

                <span className={styles.qtyValue}>
                  {item.quantity}
                </span>

                <button
                  className={styles.qtyBtn}
                  onClick={() =>
                    increaseQty(
                      item._id,
                      item.quantity
                    )
                  }
                >
                  +
                </button>

              </div>

              <div className={styles.itemPrice}>
                ₹
                {
                  (
                    parseFloat(
                      item.price
                        .toString()
                        .replace("₹", "")
                    ) * item.quantity
                  ).toFixed(2)
                }
              </div>

            </div>

          </div>

        </div>
      ))}
    </div>

    {/* RIGHT SIDE */}
    <div className={styles.sidebarSticky}>
      
      <div className={styles.glassCard}>
        
        <h2 className={styles.summaryTitle}>
          Harvest Summary
        </h2>

        <div className={styles.summaryRow}>
          <span>Subtotal</span>

          <span className={styles.value}>
            ₹{subtotal.toFixed(2)}
          </span>
        </div>

        <div className={styles.summaryRow}>
          <span>Shipping</span>

          <span className={styles.value}>
            ₹{shipping}
          </span>
        </div>

        <div className={styles.summaryRow}>
          <span>Taxes</span>

          <span className={styles.value}>
            ₹{tax}
          </span>
        </div>

        <div className={styles.spacer}></div>

        <div className={styles.totalRow}>
          
          <span className={styles.totalLabel}>
            Total Amount
          </span>

          <span className={styles.totalAmount}>
            ₹{total.toFixed(2)}
          </span>

        </div>

        <button
  className={styles.checkoutBtn}
  onClick={() => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser) {

      window.location.href = "/login";

      return;

    }

    window.location.href = "/checkout";

  }}
>
  Proceed to Checkout
</button>

      </div>

    </div>

  </div>
</div>
    </>
  );
};

export default Cart;