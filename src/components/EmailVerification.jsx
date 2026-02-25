import React, { useState } from "react";

const EmailVerification = ({ onVerificationSuccess, goToLogin }) => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const sendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch("http://13.233.133.222:8282/api/auth/sendOtp-mail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        const message = await response.text();
        setIsOtpSent(true);
        alert(message || "OTP sent successfully!");
      } else {
        const errorMessage = await response.text();
        alert(errorMessage || "Failed to send OTP");
      }
    } catch (error) {
      console.error("API error:", error);
      alert("Server not responding");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch(`http://13.233.133.222:8282/api/auth/verify-otp?code=${otp}&email=${email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const message = await response.text();
        alert(message || "OTP verified successfully!");
        onVerificationSuccess(email);
      } else {
        const errorMessage = await response.text();
        alert(errorMessage || "Invalid OTP");
      }
    } catch (error) {
      console.error("API error:", error);
      alert("Verification failed. Server not responding");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "400px"
      }}>
        <h2 style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#2d3748",
          fontSize: "24px",
          fontWeight: "700"
        }}>
          {!isOtpSent ? "📧 Email Verification" : "🔐 Enter OTP"}
        </h2>

        {!isOtpSent ? (
          <form onSubmit={sendOtp}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                fontSize: "16px",
                marginBottom: "20px",
                outline: "none",
                transition: "border-color 0.3s ease"
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#667eea",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: loading ? "not-allowed" : "pointer",
                marginBottom: "15px",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp}>
            <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>
              OTP sent to {email}
            </p>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength="6"
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                fontSize: "16px",
                marginBottom: "20px",
                outline: "none",
                textAlign: "center",
                letterSpacing: "2px"
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#48bb78",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: loading ? "not-allowed" : "pointer",
                marginBottom: "15px",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              type="button"
              onClick={() => setIsOtpSent(false)}
              style={{
                width: "100%",
                padding: "8px",
                backgroundColor: "transparent",
                color: "#667eea",
                border: "1px solid #667eea",
                borderRadius: "12px",
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              Change Email
            </button>
          </form>
        )}

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <span style={{ color: "#666" }}>Already have an account? </span>
          <button
            onClick={goToLogin}
            style={{
              background: "none",
              border: "none",
              color: "#667eea",
              cursor: "pointer",
              textDecoration: "underline",
              fontSize: "14px"
            }}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;