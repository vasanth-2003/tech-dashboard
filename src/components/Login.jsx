import {React,useState} from "react";
import "./Login.css";
import { Navigate } from "react-router-dom";

export default function Login() {
     const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    // Normally check credentials here
    setIsLoggedIn(true);
  };

  // If logged in, navigate to dashboard
  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />;
  }
  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2 className="login-title">Welcome Back</h2>

        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />
        </div>

        <button type="submit" className="login-btn" >Login</button>

        <p className="signup-text">
          Don’t have an account? <a href="#">Sign up</a>
        </p>
      </form>
    </div>
  );
}
