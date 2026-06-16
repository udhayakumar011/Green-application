import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Dashboard.module.css";

const Dashboard = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser"));

  const API_URL = "http://localhost:5000/api";

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [address, setAddress] = useState({
    street: "",
    city: "",
    zip: "",
  });

  const [savedAddress, setSavedAddress] = useState(null);

  const [editing, setEditing] = useState(false);

  const [orders, setOrders] = useState([]);

  const [cartCount, setCartCount] = useState(0);

  // ✅ FETCH USER PROFILE
  useEffect(() => {

    if (!user?._id) {
  
      navigate("/login");
      return;
  
    }
  
    fetch(`http://localhost:3000/users/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
  
        console.log("USER DATA:", data);
  
        setUserData(data);
  
        // ✅ fetch saved address also
        if (data.address) {
  
          setSavedAddress({
            street: data.address.street || "",
            city: data.address.city || "",
            zip: data.address.zip || "",
          });
  
        }
  
      })
      .catch((err) => console.log(err));
  
  }, [user?._id, navigate]);

  // ✅ FETCH ADDRESS
  useEffect(() => {

    if (!user?._id) return;
  
    fetch(`http://localhost:3000/users/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
  
        console.log("USER DATA:", data);
  
        if (data.address) {
  
          setSavedAddress({
            street: data.address.street || "",
            city: data.address.city || "",
            zip: data.address.zip || "",
          });
  
        }
  
      })
      .catch((err) => console.log(err));
  
  }, [user?._id]);
  // ✅ FETCH ORDERS
  useEffect(() => {

    if (!user?._id) return;
  
    fetch(`http://localhost:3000/orders/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
  
        console.log("ORDERS:", data);
  
        setOrders(data);
  
      })
      .catch((err) => console.log(err));
  
  }, [user?._id]);

  // ✅ CART COUNT
  
  useEffect(() => {

    const fetchCartCount = async () => {
  
      if (!user?._id) return;
  
      try {
  
        const res = await fetch(
          `http://localhost:3000/cart/${user._id}`
        );
  
        const data = await res.json();
  
        setCartCount(data.length);
  
      } catch (error) {
  
        console.log(error);
  
      }
  
    };
  
    fetchCartCount();
  
  }, [user?._id]);
  // ✅ SAVE ADDRESS
  const handleSaveAddress = async () => {

    if (
      !address.street ||
      !address.city ||
      !address.zip
    ) return;

    try {

      const response = await fetch(
        `http://localhost:3000/users/address/${user._id}`,

        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(address),
        }
      );

      const data = await response.json();

      setSavedAddress(data.user.address);

      setEditing(false);

      alert("✅ Address Updated");

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className={styles.dashboardPage}>

      {/* HEADER */}
      <div className={styles.pageHeader}>
        
        
        <div className={styles.pageHeader}>

  <h1 className={styles.pageTitle}>
    My Profile
  </h1>

  <p className={styles.pageSubtitle}>
    Managing your personal botanical journey.
  </p>

  <button
    className={styles.logoutBtn}
    onClick={() => {

      localStorage.removeItem("currentUser");

      navigate("/login");

    }}
  >
    Logout
  </button>

</div>
      </div>

      <div className={styles.dashboardGrid}>

        {/* LEFT */}
        <div className={styles.leftCol}>

          {/* PROFILE */}
          <div className={styles.profileCard}>

            <div className={styles.avatarWrapper}>

              <div className={styles.avatar}>
                {userData.name?.charAt(0).toUpperCase()}
              </div>

              <div className={styles.verifiedBadge}>
                ✓
              </div>

            </div>

            <h2 className={styles.userName}>
              {userData.name}
            </h2>

            <span className={styles.memberBadge}>
              PREMIUM MEMBER
            </span>

            <div className={styles.contactList}>

              <div className={styles.contactItem}>

                <span className="material-symbols-outlined">
                  mail
                </span>

                <div>
                  <p className={styles.contactLabel}>
                    EMAIL ADDRESS
                  </p>

                  <p className={styles.contactValue}>
                    {userData.email}
                  </p>
                </div>

              </div>

              <div className={styles.contactItem}>

                <span className="material-symbols-outlined">
                  phone
                </span>

                <div>
                  <p className={styles.contactLabel}>
                    PHONE NUMBER
                  </p>

                  <p className={styles.contactValue}>
                    {
                      userData.phone ||
                      "+91 98765 43210"
                    }
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* CART */}
          <div className={styles.creditsCard}>

            <div className={styles.creditsLeaf}>
              🌿
            </div>

            <p className={styles.creditsLabel}>
              Your Cart
            </p>

            <p className={styles.creditsValue}>
              {cartCount} items added to your cart
            </p>

            <button
              className={styles.redeemBtn}
              onClick={() => navigate("/cart")}
            >
              Proceed to Buy
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <div className={styles.rightCol}>

          {/* ORDERS */}
          <div className={styles.card}>

            <div className={styles.cardHeader}>

              <div>

                <h2 className={styles.cardTitle}>
                  Order History
                </h2>

                <p className={styles.cardSubtitle}>
                  Your recent cultivation deliveries
                </p>

              </div>

            </div>

            <div className={styles.ordersTable}>

              <div className={styles.tableHead}>
                <span>ORDER ID</span>
                <span>DATE</span>
                <span>AMOUNT</span>
                <span>STATUS</span>
              </div>

              {
                orders.map((order) => (

                  <div
                    className={styles.tableRow}
                    key={order._id}
                  >

                    <span className={styles.orderId}>
                      {order.orderId}
                    </span>

                    <span className={styles.orderDate}>
                      {order.date}
                    </span>

                    <span className={styles.orderAmount}>
                      ₹{order.amount}
                    </span>

                    <span
                      className={`${styles.statusBadge} ${styles[order.status.toLowerCase()]}`}
                    >
                      {order.status}
                    </span>

                  </div>

                ))
              }

            </div>

          </div>

          {/* SAVED ADDRESS */}
          {
            savedAddress && !editing && (

              <div className={styles.card}>

                <div className={styles.cardHeader}>

                  <div>

                    <h2 className={styles.cardTitle}>
                      Saved Address
                    </h2>

                    <p className={styles.cardSubtitle}>
                      Your default delivery location
                    </p>

                  </div>

                  <button
                    className={styles.viewAllBtn}
                    onClick={() => {

                      setAddress(savedAddress);
                    
                      setEditing(true);
                    
                    }}
                  >
                    Edit →
                  </button>

                </div>

                <div className={styles.savedAddressBox}>

                  <span
                    className="material-symbols-outlined"
                    style={{
                      color: "var(--primary)",
                      fontSize: "1.5rem",
                    }}
                  >
                    location_on
                  </span>

                  <div>

                    <p className={styles.savedStreet}>
                      {savedAddress.street}
                    </p>

                    <p className={styles.savedCity}>
                      {savedAddress.city} — {savedAddress.zip}
                    </p>

                  </div>

                </div>

              </div>

            )
          }

          {/* ADDRESS FORM */}
          {
            (!savedAddress || editing) && (

              <div className={styles.card}>

                <div className={styles.cardHeader}>

                  <div>

                    <h2 className={styles.cardTitle}>
                      Shipping Address
                    </h2>

                    <p className={styles.cardSubtitle}>
                      Update where your greens grow
                    </p>

                  </div>

                </div>

                <div className={styles.formGrid}>

                  <div className={styles.formGroup}>

                    <label className={styles.formLabel}>
                      STREET ADDRESS
                    </label>

                    <input
                      className={styles.formInput}
                      type="text"
                      placeholder="123 Chlorophyll Lane"
                      value={address.street}
                      onChange={(e) =>
                        setAddress({
                          ...address,
                          street: e.target.value,
                        })
                      }
                    />

                  </div>

                  <div className={styles.formRow}>

                    <div className={styles.formGroup}>

                      <label className={styles.formLabel}>
                        CITY
                      </label>

                      <input
                        className={styles.formInput}
                        type="text"
                        placeholder="Coimbatore"
                        value={address.city}
                        onChange={(e) =>
                          setAddress({
                            ...address,
                            city: e.target.value,
                          })
                        }
                      />

                    </div>

                    <div className={styles.formGroup}>

                      <label className={styles.formLabel}>
                        ZIP CODE
                      </label>

                      <input
                        className={styles.formInput}
                        type="text"
                        placeholder="641001"
                        value={address.zip}
                        onChange={(e) =>
                          setAddress({
                            ...address,
                            zip: e.target.value,
                          })
                        }
                      />

                    </div>

                  </div>

                  <div className={styles.formActions}>

                    {
                      editing && (

                        <button
                          className={styles.cancelBtn}
                          onClick={() => setEditing(false)}
                        >
                          Cancel
                        </button>

                      )
                    }

                    <button
                      className={styles.updateBtn}
                      onClick={handleSaveAddress}
                    >
                      {
                        editing
                          ? "Save Changes"
                          : "Update Information"
                      }
                    </button>

                  </div>

                </div>

              </div>

            )
          }

        </div>

      </div>

    </div>
  );
};

export default Dashboard;