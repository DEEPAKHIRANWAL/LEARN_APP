import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import EmailVerification from "./components/EmailVerification";

function App() {
  const [currentView, setCurrentView] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView("login");
  };

  const handleEmailVerified = (email) => {
    setVerifiedEmail(email);
    setCurrentView("register");
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={handleLogout} />;
  }

  if (currentView === "emailVerification") {
    return (
      <EmailVerification 
        onVerificationSuccess={handleEmailVerified}
        goToLogin={() => setCurrentView("login")}
      />
    );
  }

  if (currentView === "register") {
    return (
      <Register 
        goToLogin={() => setCurrentView("login")}
        verifiedEmail={verifiedEmail}
      />
    );
  }

  return (
    <Login 
      goToRegister={() => setCurrentView("emailVerification")} 
      onLoginSuccess={handleLoginSuccess}
    />
  );
}

export default App;
