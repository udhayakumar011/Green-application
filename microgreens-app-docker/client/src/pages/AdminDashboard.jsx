

import { useEffect, useState } from "react";
import { useNavigate }
from "react-router-dom";

import styles from "../styles/AdminDashboard.module.css";

export default function AdminDashboard() {

  const navigate = useNavigate();

useEffect(() => {

  const admin =
    localStorage.getItem("admin");

  if (!admin) {

    navigate("/admin-login");

  }

}, []);

  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    customers: 0,
    products: 0,
  });

  const [orders, setOrders] = useState([]);

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard = async () => {

    try {

      const orderRes = await fetch(
        "http://localhost:3000/orders"
      );

      const orderData = await orderRes.json();

      const productRes = await fetch(
        "http://localhost:3000/products"
      );

      const productData = await productRes.json();

      const ordersArray = orderData.orders || [];

      const productsArray =
        productData.products || [];

      setOrders(ordersArray);

      setProducts(productsArray);

      const revenue = ordersArray.reduce(
        (acc, item) =>
          acc + Number(item.amount || 0),
        0
      );

      const customers = new Set(
        ordersArray.map(item => item.userId)
      ).size;

      setStats({
        totalOrders: ordersArray.length,
        revenue,
        customers,
        products: productsArray.length,
      });

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div div className={styles.dashboardShell}>

    {/* Sidebar */}
    <aside className={styles.sidebar}>

      <div className={styles.logoSection}>
        <h1>Adona Admin</h1>
        <p>Smart Farm Panel</p>
      </div>

      <div className={styles.navMenu}>
        <button className={styles.activeNav}>
          Dashboard
        </button>

        <button>Products</button>
        <button>Orders</button>
        <button>Customers</button>
        <button>Leads</button>
        <button>Analytics</button>
      </div>

    </aside>
    

    <div className={styles.mainContent}>

  {/* TOP BAR */}
  <div className={styles.topBar}>

    <div>
      <h1 className={styles.pageTitle}>
        Dashboard Overview
      </h1>

      <p className={styles.pageSubtitle}>
        Welcome back, monitor your business performance.
      </p>
    </div>

    <div className={styles.profileBox}>
      <div>
        <h3>Princy</h3>
        <p>Admin</p>
      </div>

      <div className={styles.avatar}>
        P
      </div>
    </div>

  </div>

  {/* KPI CARDS */}
  <div className={styles.cardGrid}>

    {/* CARD 1 */}
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span>🛒</span>
        <span className={styles.growthTag}>
          +12%
        </span>
      </div>

      <h2>Total Orders</h2>
      <h1>{stats.totalOrders}</h1>
    </div>

    {/* CARD 2 */}
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span>💰</span>
        <span className={styles.growthTag}>
          +18%
        </span>
      </div>

      <h2>Revenue</h2>
      <h1>₹{stats.totalRevenue}</h1>
    </div>

    {/* CARD 3 */}
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span>👥</span>
        <span className={styles.growthTag}>
          +6%
        </span>
      </div>

      <h2>Customers</h2>
      <h1>{stats.totalCustomers}</h1>
    </div>

    {/* CARD 4 */}
    <div className={styles.cardDark}>
      <div className={styles.cardTop}>
        <span>🌱</span>
        <span className={styles.activeBadge}>
          LIVE
        </span>
      </div>

      <h2>Products</h2>
      <h1>{stats.totalProducts}</h1>

      <div className={styles.progressBar}>
        <div className={styles.progressFill}></div>
      </div>
    </div>

  </div>

  {/* MIDDLE SECTION */}
  <div className={styles.middleGrid}>

    {/* CHART */}
    <div className={styles.chartCard}>
      <h1>Weekly Revenue</h1>

      <p>Last 7 days performance</p>

      <div className={styles.chartArea}>

        {[40,60,90,70,100,85,65].map((item,index)=>(
          <div
            className={styles.barWrap}
            key={index}
          >

            <div
              className={styles.bar}
              style={{
                height:`${item * 2}px`
              }}
            ></div>

            <span>
              {
                ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][index]
              }
            </span>

          </div>
        ))}

      </div>
    </div>

    {/* ACTIVITY */}
    <div className={styles.activityCard}>
      <h1>Recent Activity</h1>

      <div className={styles.activityItem}>
        <div className={styles.greenDot}></div>

        <div>
          <h3>New Order</h3>
          <p>Red Amaranth ordered.</p>
        </div>
      </div>

    </div>

  </div>

</div>
</div>
  );
}
