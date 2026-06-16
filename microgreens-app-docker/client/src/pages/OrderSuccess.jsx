import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/OrderSuccess.module.css";

const OrderSuccess = () => {

  const navigate = useNavigate();

  const [showReceipt, setShowReceipt] =
    useState(false);

  const order = JSON.parse(
    localStorage.getItem("latestOrder")
  );
  console.log(order);
  const items = order?.items || [];

  const subtotal = items.reduce((acc, item) => {

    const cleanPrice = parseFloat(
      String(item.price).replace("₹", "")
    ) || 0;
  
    const qty = Number(item.quantity) || 1;
  
    return acc + cleanPrice * qty;
  
  }, 0);
  
  const tax = subtotal * 0.05;
  
  const total = subtotal + tax;

  return (

    <div className={styles.successPage}>

      {!showReceipt ? (

        <>
          <div className={styles.successIcon}>
            ✓
          </div>

          <h1 className={styles.title}>
            Order Placed Successfully!
          </h1>

          <p className={styles.subtitle}>
            Your microgreens are now being prepared.
          </p>

          <div className={styles.infoGrid}>

            {/* ORDER CARD */}
            <div className={styles.orderCard}>

              <p className={styles.orderLabel}>
                ORDER REFERENCE
              </p>

              <h2 className={styles.orderId}>
                #{order?.orderId}
              </h2>

              <p className={styles.orderText}>
                Payment Method:
                {" "}
                {order?.paymentMethod}
              </p>

            </div>

            {/* STATUS CARD */}
            <div className={styles.statusCard}>

              <h2 className={styles.statusTitle}>
                🌱 Order Status
              </h2>

              <div className={styles.step}>

                <div className={styles.activeCircle}>
                  ✓
                </div>

                <div>

                  <h3>
                    Order Confirmed
                  </h3>

                  <p>
                    Your order has been received.
                  </p>

                </div>

              </div>

              <div className={styles.step}>

                <div className={styles.processingCircle}>
                </div>

                <div>

                  <h3>
                    Preparing Greens
                  </h3>

                  <p>
                    Fresh microgreens are being packed.
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className={styles.actions}>

            <button
              className={styles.shopBtn}
              onClick={() =>
                navigate("/products")
              }
            >
              Continue Shopping
            </button>

            <button
              className={styles.receiptBtn}
              onClick={() =>
                setShowReceipt(true)
              }
            >
              View Full Receipt
            </button>

          </div>
        </>

      ) : (

        <div className={styles.receiptContainer}>

          <div className={styles.receiptTop}>

            <div>

              <p className={styles.orderLabel}>
                ORDER CONFIRMED
              </p>

              <h1 className={styles.receiptTitle}>
                Thank you for growing with us.
              </h1>

            </div>

            <button
              className={styles.printBtn}
              onClick={() => window.print()}
            >
              Print Receipt
            </button>

          </div>

          <div className={styles.receiptMeta}>

            <div>
              <p>ORDER ID</p>
              <h3>
                #{order?.orderId}
              </h3>
            </div>

            <div>
              <p>PAYMENT</p>
              <h3>
                {order?.paymentMethod}
              </h3>
            </div>

            <div>
  <p>TOTAL</p>

  <h3>
    ₹{total.toFixed(2)}
  </h3>
</div>

          </div>

          <div className={styles.receiptItems}>

            {items.map((item, index) => (

              <div
                className={styles.receiptItem}
                key={index}
              >

                <div className={styles.leftReceipt}>

                  <img
                    src={item.image}
                    alt={item.title}
                    className={styles.productImage}
                  />

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      Qty: {item.quantity}
                    </p>

                  </div>

                </div>

                <h3>
                  ₹
                  {(
  (parseFloat(
    String(item.price).replace("₹", "")
  ) || 0) *
  (Number(item.quantity) || 1)
).toFixed(2)}
                </h3>

              </div>

            ))}

          </div>
          <div className={styles.totalCard}>

<div>
  <span>Subtotal</span>

  <span>
    ₹{subtotal.toFixed(2)}
  </span>
</div>

<div>
  <span>Tax</span>

  <span>
    ₹{tax.toFixed(2)}
  </span>
</div>

<div className={styles.totalRow}>
  <span>Total Paid</span>

  <span>
    ₹{total.toFixed(2)}
  </span>
</div>

</div>

        </div>

      )}

    </div>

  );

};

export default OrderSuccess;  