import React from "react";
import "../styling/auth.css";

const Login = () => {
  return (
    <div className="auth-page">
      <div className="logo-section">
        <div className="logo">₿</div>
        <h1>CryptoTrader Pro</h1>
        <p>Your gateway to smart crypto trading</p>
      </div>

      <div className="auth-card">
        <div className="auth-tabs">
          <button className="tab active">Sign In</button>
          <button className="tab">Sign Up</button>
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <div className="input-wrapper">
            <span className="icon">✉️</span>
            <input type="email" placeholder="trader@example.com" />
          </div>
        </div>

        <div className="form-group">
          <label>Password</label>
          <div className="input-wrapper">
            <span className="icon">🔒</span>
            <input type="password" placeholder="Enter your password" />
            <span className="eye">👁️</span>
          </div>
          <a href="#" className="forgot">
            Forgot password?
          </a>
        </div>

        <button className="sign-in-btn">
          Sign In <span>→</span>
        </button>

        <p className="terms">
          By continuing, you agree to our <a href="#">Terms of Service</a> and{" "}
          <a href="#">Privacy Policy</a>
        </p>
      </div>

      <div className="features">
        <div className="feature">
          <div className="feature-icon green">🛡️</div>
          <span>Bank-Level Security</span>
        </div>
        <div className="feature">
          <div className="feature-icon yellow">⚡</div>
          <span>Lightning Fast</span>
        </div>
        <div className="feature">
          <div className="feature-icon purple">📈</div>
          <span>Smart Analytics</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
