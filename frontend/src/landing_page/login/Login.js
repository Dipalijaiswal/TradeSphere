import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/login", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
      const data = response.data;

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    const email = window.prompt("Enter the email address for your account");
    if (!email) return;

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email.trim().toLowerCase(),
      });
      setError("");

      if (response.data.resetToken) {
        const newPassword = window.prompt(
          "Enter a new password (8+ characters)"
        );
        if (!newPassword) return;
        await api.post("/auth/reset-password", {
          token: response.data.resetToken,
          password: newPassword,
        });
        alert("Password updated. Please log in again.");
      } else {
        alert(response.data.message);
      }
    } catch (resetError) {
      setError(
        resetError.response?.data?.message ||
          "Unable to process the password reset request."
      );
    }
  };

  return (
    <main className="login-page">
      <div className="login-layout">
        <section className="login-intro" aria-label="TradeSphere account">
          <span className="login-eyebrow">TRADE WITH CLARITY</span>
          <h1>Good to see you again.</h1>
          <p>
            Sign in to pick up where you left off and stay on top of your
            investments.
          </p>
          <div className="login-highlights">
            <div className="login-highlight">
              <span aria-hidden="true">01</span>
              <p>Keep your portfolio close</p>
            </div>
            <div className="login-highlight">
              <span aria-hidden="true">02</span>
              <p>Follow your market watchlist</p>
            </div>
          </div>
        </section>

        <section className="login-card" aria-labelledby="login-heading">
          <div className="login-card-heading">
            <span className="login-card-label">YOUR ACCOUNT</span>
            <h2 id="login-heading">Log in</h2>
            <p>Enter your details to access your account.</p>
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? "Logging in..." : "Log in to your account"}
            </button>
          </form>

          <button
            type="button"
            className="login-forgot"
            onClick={handlePasswordReset}
          >
            Forgot password?
          </button>

          <p className="login-signup">
            New to TradeSphere? <Link to="/signup">Create an account</Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export default Login;
