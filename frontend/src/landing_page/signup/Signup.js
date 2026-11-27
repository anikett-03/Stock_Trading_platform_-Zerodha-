import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
        const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";
        const res = await axios.post(`${API_URL}/login`, {
          email: form.email,
          password: form.password,
        });

        localStorage.setItem("userId", res.data._id);
        localStorage.setItem("userName", res.data.fullname);
        localStorage.setItem("userEmail", res.data.email);

        window.location.href = DASHBOARD_URL;
      } else {
        const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
        const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";
        const res = await axios.post(`${API_URL}/signup`, form);

        localStorage.setItem("userId", res.data._id);
        localStorage.setItem("userName", res.data.fullname);
        localStorage.setItem("userEmail", res.data.email);

        window.location.href = DASHBOARD_URL;
      }
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message ||
        (isLogin ? "Invalid email or password" : "Signup failed. Please try again.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center justify-content-center my-5">
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="/media/images/largestBroker.svg"
            alt="Zerodha largest broker"
            className="img-fluid"
            style={{ maxHeight: "350px" }}
          />
          <h2 className="mt-4 text-muted fs-4">
            {isLogin ? "Welcome back to Zerodha Kite" : "Open a Zerodha account"}
          </h2>
          <p className="text-muted">
            Start investing in equity, derivatives, mutual funds, and more with zero brokerage.
          </p>
        </div>

        <div className="col-md-5 offset-md-1">
          <div className="card shadow-sm border-0 p-4" style={{ borderRadius: "10px" }}>
            <div className="d-flex border-bottom mb-4">
              <button
                type="button"
                className={`btn flex-fill pb-2 ${
                  !isLogin ? "border-bottom border-primary border-3 fw-bold text-primary" : "text-muted"
                }`}
                style={{ borderRadius: 0, boxShadow: "none" }}
                onClick={() => {
                  setIsLogin(false);
                  setError("");
                }}
              >
                Sign Up
              </button>
              <button
                type="button"
                className={`btn flex-fill pb-2 ${
                  isLogin ? "border-bottom border-primary border-3 fw-bold text-primary" : "text-muted"
                }`}
                style={{ borderRadius: 0, boxShadow: "none" }}
                onClick={() => {
                  setIsLogin(true);
                  setError("");
                }}
              >
                Log In
              </button>
            </div>

            {error && (
              <div className="alert alert-danger py-2" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="mb-3">
                  <label className="form-label text-muted small fw-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullname"
                    className="form-control form-control-lg fs-6"
                    placeholder="e.g. Jane Doe"
                    value={form.fullname}
                    onChange={handleChange}
                    required={!isLogin}
                  />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label text-muted small fw-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control form-control-lg fs-6"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-muted small fw-semibold">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  className="form-control form-control-lg fs-6"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 fs-6 py-2"
                style={{ backgroundColor: "#387ed1", borderColor: "#387ed1" }}
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                  ? "Log in to Kite"
                  : "Continue to Kite"}
              </button>
            </form>

            <div className="text-center mt-3">
              <small className="text-muted">
                {isLogin ? (
                  <>
                    Don't have an account?{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0 small text-decoration-none"
                      onClick={() => {
                        setIsLogin(false);
                        setError("");
                      }}
                    >
                      Sign up now
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0 small text-decoration-none"
                      onClick={() => {
                        setIsLogin(true);
                        setError("");
                      }}
                    >
                      Log in here
                    </button>
                  </>
                )}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
