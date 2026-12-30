import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isLogin = mode === "login";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="card auth-card">
        <div className="logo-lg">🔔</div>
        <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>
        <p className="muted">
          {isLogin
            ? "Sign in to manage your notifications."
            : "Get started in seconds."}
        </p>

        <form onSubmit={submit} className="stack">
          {!isLogin && (
            <input
              required
              placeholder="Full name"
              value={form.name}
              onChange={set("name")}
            />
          )}
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={set("email")}
          />
          <input
            required
            type="password"
            minLength={6}
            placeholder="Password (min 6 chars)"
            value={form.password}
            onChange={set("password")}
          />
          {error && <div className="error">{error}</div>}
          <button className="btn btn-primary btn-block" disabled={busy}>
            {busy ? "Please wait…" : isLogin ? "Sign in" : "Sign up"}
          </button>
        </form>

        <p className="muted center-text">
          {isLogin ? (
            <>
              New here? <Link to="/register">Create an account</Link>
            </>
          ) : (
            <>
              Already have an account? <Link to="/login">Sign in</Link>
            </>
          )}
        </p>
        {isLogin && (
          <p className="hint">Demo: admin@example.com / password123</p>
        )}
      </div>
    </div>
  );
}
