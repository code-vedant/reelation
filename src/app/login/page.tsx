"use client";

import { useState } from "react";

const panelVideo =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with your real auth call, e.g.
      // const res = await fetch("/api/login", { method: "POST", body: JSON.stringify({ email, password, remember }) });
      // if (!res.ok) throw new Error("Wrong email or password.");
      await new Promise((r) => setTimeout(r, 900));
      window.location.href = "/";
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-side">
        <a href="/" className="brand login-brand">
          circl<span>$</span>
        </a>

        <div className="login-card">
          <h1>
            Welcome <span>back.</span>
          </h1>
          <p className="login-sub">
            Log in to pick up where you left off with your creators and circles.
          </p>

          <button type="button" className="social-button">
            <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
              <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
              <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
            </svg>
            Continue with Google
          </button>

          <div className="login-divider">
            <span>or log in with email</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="field">
              <span>Password</span>
              <div className="password-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="login-row">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Keep me logged in
              </label>
              <a href="/forgot-password" className="text-link small">
                Forgot password?
              </a>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="primary-button login-submit" disabled={loading}>
              {loading ? "Logging in…" : "Log in"}
              <span className="btn-arrow">↗</span>
            </button>
          </form>

          <p className="login-switch">
            New to circl$? <a href="/signup">Create an account</a>
          </p>
        </div>

        <p className="login-footer">© 2026 circl$</p>
      </section>

      <aside className="login-visual" aria-hidden="true">
        <video src={panelVideo} autoPlay muted loop playsInline />
        <div className="login-visual-overlay" />
        <p className="login-quote">
          Good content brings us together. <span>Great communities make us stay.</span>
        </p>
      </aside>
    </main>
  );
}