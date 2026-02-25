import React, { useState } from "react";

const Login = ({ goToRegister, onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    // if (!email || !password) {
    //   alert("Please fill all fields");
    //   return;
    // }
    // alert("Login Successful (Demo)");
  // };

  const handleForgotPassword = () => {
    alert("Forgot Password clicked!");
  };
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    const userData = { username, password };

    try {
      const response = await fetch("http://13.233.133.222:8282/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify({
          username: data.username,
          email: data.email,
          roles: data.roles
        }));
        alert(`Welcome ${data.username}!`);
        onLoginSuccess && onLoginSuccess(data);
      } else {
        const errorText = await response.text();
        alert(errorText || "Login failed");
      }
    } catch (error) {
      console.error("API error:", error);
      alert("Server not responding");
    }
  };
  return (
    <div
      style={{
        minHeight: "91vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${process.env.PUBLIC_URL + '/images/shopping-4424344.jpg'})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <form
        style={{
          backgroundColor: "rgba(255,255,255,0.85)",
          padding: "30px",
          borderRadius: "10px",
          width: "300px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
        }}
        onSubmit={handleSubmit}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          style={{ width: "100%", padding: "10px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", marginBottom: "10px" }}
        >
          Login
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
          <span style={{ color: "#4f46e5", cursor: "pointer" }} onClick={goToRegister}>
            New Registration
          </span>
          <span style={{ color: "#4f46e5", cursor: "pointer" }} onClick={handleForgotPassword}>
            Forgot Password?
          </span>
        </div>
      </form>
    </div>
  );
};

export default Login;
