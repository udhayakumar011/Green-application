import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

const AdminLogin = () => {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleAdminLogin =
    async (e) => {

      e.preventDefault();

      try {

        const response = await fetch(
          "http://localhost:3000/admin/login",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              email,
              password
            })
          }
        );

        const data =
          await response.json();

        if (!data.success) {

          alert(data.message);

          return;

        }

        // save admin
        localStorage.setItem(
          "admin",
          JSON.stringify(data.admin)
        );

        alert("Admin Login Success");

        navigate("/admin-dashboard");

      }

      catch (error) {

        console.log(error);

      }

    };

  return (

    <div
      style={{
        padding: "40px"
      }}
    >

      <h1>Admin Login</h1>

      <form
        onSubmit={handleAdminLogin}
      >

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );

};

export default AdminLogin;