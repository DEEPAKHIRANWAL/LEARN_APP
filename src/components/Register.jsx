import React, { useState } from "react";

const Register = ({ goToLogin, verifiedEmail }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState(verifiedEmail || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const userData = {
      username,
      email,
      password,
      enable: true,
      status: "ACTIVE",
      roles: ["USER"]
    };

    try {
      const response = await fetch("http://13.233.133.222:8282/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        await response.json();
        alert("Registration successful!");
        goToLogin && goToLogin();
      } else {
        const err = await response.json();
        if (response.status === 409) {
          alert("Username already exists. Please choose a different username.");
        } else {
          alert(err.error || "Registration failed");
        }
      }
    } catch (error) {
      console.error("API error:", error);
      alert("Server not responding");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Register
        </button>

        <p style={styles.link} onClick={goToLogin}>
          Already have an account? Login
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "url('/images/daniel-gomez-gFsYqXpAva4-unsplash.jpg') center/cover no-repeat",
    padding: "20px",
  },
  form: {
    background: "rgba(255,255,255,0.9)",
    padding: "30px",
    borderRadius: "8px",
    width: "300px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
  },
  link: {
    marginTop: "15px",
    color: "#4f46e5",
    cursor: "pointer",
    textAlign: "center",
  },
};

export default Register;
