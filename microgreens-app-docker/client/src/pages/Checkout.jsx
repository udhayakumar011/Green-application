import React, {
  useEffect,
  useState
} from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/checkout.module.css";

const Checkout = () => {
  const navigate = useNavigate();
  const saveOrder = async (
    paymentMethod
  ) => {
  
    try {
  
      const orderData = {
  
        userId: user._id,
  
        orderId:
          "VG-" +
          Math.floor(
            10000 +
            Math.random() * 90000
          ),
  
        amount: total.toFixed(2),
  
        status: "Confirmed",
  
        paymentMethod,
  
        items: cartItems,
  
        date: new Date()
          .toLocaleDateString(),
  
      };
  
      const res = await fetch(
        "http://localhost:3000/orders",
        {
  
          method: "POST",
  
          headers: {
            "Content-Type":
              "application/json",
          },
  
          body: JSON.stringify(
            orderData
          ),
  
        }
      );
  
      const data = await res.json();
  
      localStorage.setItem(
        "latestOrder",
        JSON.stringify(data)
      );
  
      
  
    } catch (error) {
  
      console.log(error);
  
    }
  
  };
  const clearCart = async () => {

    try {
  
      await fetch(
        `http://localhost:3000/cart/clear/${user._id}`,
        {
          method: "DELETE",
        }
      );
  
      setCartItems([]);
  
    } catch (error) {
  
      console.log(error);
  
    }
  
  };
  const handlePayment = async () => {

    // COD
    if (paymentMethod === "cod") {

      await saveOrder("COD");
    
      localStorage.removeItem("cart");
    
      await clearCart();
    
      navigate("/order-success");
    
      return;
    
    }
  
    // Razorpay
    try {
  
      const res = await fetch(
        "http://localhost:3000/payment/create-order",
        {
          method: "POST",
  
          headers: {
            "Content-Type":
              "application/json",
          },
  
          body: JSON.stringify({
            amount: total,
          }),
        }
      );
  
      const data = await res.json();
  
      const options = {
  
        key:
          "rzp_test_SmwYPcadHOKQ7t",
  
        amount: data.amount,
  
        currency: data.currency,
  
        name: "Adona's Microgreens",
  
        description:
          "Microgreens Order",
  
        order_id: data.id,
  
        handler: async function () {

          await saveOrder("Razorpay");
        
          localStorage.removeItem("cart");

        await clearCart();
          navigate("/order-success");
        
        },
  
        theme: {
          color: "#006a35",
        },
  
      };
  
      const razorpay =
        new window.Razorpay(options);
  
      razorpay.open();
  
    } catch (error) {
  
      console.log(error);
  
      alert("Payment Failed");
  
    }
  
  };
  
    const [cartItems, setCartItems] = useState([]);
    const [paymentMethod, setPaymentMethod] =
  useState("razorpay");

const [savedAddress, setSavedAddress] =
  useState(null);
  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );


  useEffect(() => {
    if (!user?._id) return;

    fetchUser();
  
  }, [user?._id]);

  
  
  const fetchUser = async () => {
  
    try {
  
      const res = await fetch(
        `http://localhost:3000/users/${user._id}`
      );
  
      const data = await res.json();
  
      setSavedAddress(data.address);
  
    } catch (error) {
  
      console.log(error);
  
    }
  
  };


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

const subtotal = cartItems.reduce(
  (acc, item) => {

    const price =
      typeof item.price === "string"
        ? parseFloat(
            item.price.replace("₹", "")
          )
        : item.price;

    return acc + price * item.quantity;

  },
  0
);

const shipping = 0;

const tax = subtotal * 0.05;

const total = subtotal + shipping + tax;

  return (

    <div className={styles.checkoutPage}>

      <div className={styles.checkoutContainer}>

        {/* LEFT */}
        <div className={styles.leftSection}>

          <h1 className={styles.title}>
            Express Checkout
          </h1>

          <p className={styles.subtitle}>
            Fast, secure, and encrypted payment processing.
          </p>

          <div className={styles.section}>

  <h2>Shipping Address</h2>

  {
    savedAddress ? (

      <div className={styles.addressCard}>

        <p>
          {savedAddress.street}
        </p>

        <p>
          {savedAddress.city}
        </p>

        <p>
          {savedAddress.zip}
        </p>

      </div>

    ) : (

      <p>No saved address found</p>

    )
  }

<button
  className={styles.addAddressBtn}
  onClick={() => navigate("/dashboard")}
>
  Add New Address
</button>
</div>

          <div className={styles.section}>

  <h2>Payment Method</h2>

  <div className={styles.paymentOptions}>

    <label className={styles.paymentCard}>

      <input
        type="radio"
        value="razorpay"
        checked={
          paymentMethod === "razorpay"
        }
        onChange={(e) =>
          setPaymentMethod(e.target.value)
        }
      />

      <span>
        Razorpay
      </span>

    </label>

    <label className={styles.paymentCard}>

      <input
        type="radio"
        value="cod"
        checked={
          paymentMethod === "cod"
        }
        onChange={(e) =>
          setPaymentMethod(e.target.value)
        }
      />

      <span>
        Cash on Delivery
      </span>

    </label>

  </div>

</div>

        </div>

        {/* RIGHT */}
        <div className={styles.rightSection}>

          <div className={styles.summaryCard}>

            <h2>Order Summary</h2>
            {
  cartItems.map((item) => (

    <div
      key={item._id}
      className={styles.summaryProduct}
    >

      <div>

        <p>{item.title}</p>

        <small>
          Qty: {item.quantity}
        </small>

      </div>

      <span>

        ₹
        {
          (
            parseFloat(
              item.price.toString()
                .replace("₹", "")
            ) * item.quantity
          ).toFixed(2)
        }

      </span>

    </div>

  ))
}

            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>FREE</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Tax</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>

            <div className={styles.totalRow}>
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button
  className={styles.checkoutBtn}
  onClick={handlePayment}
>
  Complete Purchase
</button>

          </div>

        </div>

      </div>

    </div>

  );

};

export default Checkout;