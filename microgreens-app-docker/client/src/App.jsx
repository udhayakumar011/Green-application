import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";

import Footer from "./components/Footer";
import Header from "./components/Header";

import Cart from "./pages/Cart";
import Dashboard from "./pages/Dashboard";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin
from "./pages/AdminLogin";

function Layout() {

  const location = useLocation();

  // ADMIN PAGE CHECK
  const isAdminPage =
    location.pathname === "/admin-dashboard";

  const [searchInput, setSearchInput] =
    useState("");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [cart, setCart] = useState([]);

  return (

    <>

      {/* HIDE HEADER IN ADMIN */}
      {!isAdminPage && (

        <Header
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          setSearchTerm={setSearchTerm}
        />

      )}

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <Products
              cart={cart}
              setCart={setCart}
              searchTerm={searchTerm}
            />
          }
        />

        {/* PRODUCT DETAILS */}
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* CART */}
        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={<Checkout />}
        />

        {/* ORDER SUCCESS */}
        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

<Route
  path="/admin-login"
  element={<AdminLogin />}
/>


      </Routes>

     
      {/* HIDE FOOTER IN ADMIN */}
      {!isAdminPage && <Footer />}

    </>

  );
}

function App() {

  return (

    <BrowserRouter>

      <Layout />

    </BrowserRouter>

  );

}

export default App;