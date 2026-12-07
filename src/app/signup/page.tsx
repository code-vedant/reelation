"use client";

import { useState } from "react";

const panelVideo =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0–4
}

const strengthLabels = ["Too short", "Weak", "Okay", "Good", "Strong"];

export default function SignupPage() {
  const [role, setRole] = useState("fan");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = getStrength(password);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) return setError("Enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Your password must be at least 8 characters.");
    if (!agree) return setError("Accept the terms to create your account.");

    setLoading(true);
    try {
      // TODO: replace with your real signup call, e.g.
      // const res = await fetch("/api/signup", { method: "POST", body: JSON.stringify({ role, name, email, password }) });
      // if (!res.ok) throw new Error("We couldn't create your account.");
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
            Find your <span>people.</span>
          </h1>
          <p className="login-sub">
            Create your free account to discover creators or start your own circle.
          </p>

          <div className="role-toggle" role="radiogroup" aria-label="I want to">
            <button
              type="button"
              role="radio"
              aria-checked={role === "fan"}
              className={role === "fan" ? "active" : ""}
              onClick={() => setRole("fan")}
            >
              Discover creators
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={role === "creator"}
              className={role === "creator" ? "active" : ""}
              onClick={() => setRole("creator")}
            >
              Build a circle
            </button>
          </div>

          <button type="button" className="social-button">
            <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
              <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
              <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
            </svg>
            Sign up with Google
          </button>

          <div className="login-divider">
            <span>or sign up with email</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span>{role === "creator" ? "Creator or circle name" : "Full name"}</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={role === "creator" ? "The visual journal" : "Your name"}
                autoComplete="name"
                required
              />
            </label>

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
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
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

              {password && (
                <div className="strength" data-level={strength}>
                  <div className="strength-bars">
                    {[1, 2, 3, 4].map((n) => (
                      <i key={n} className={strength >= n ? "on" : ""} />
                    ))}
                  </div>
                  <small>{strengthLabels[strength]}</small>
                </div>
              )}
            </label>

            <label className="remember terms">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>
                I agree to the <a href="/terms">Terms</a> and{" "}
                <a href="/privacy">Privacy Policy</a>.
              </span>
            </label>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="primary-button login-submit" disabled={loading}>
              {loading ? "Creating account…" : "Create account"}
              <span className="btn-arrow">↗</span>
            </button>
          </form>

          <p className="login-switch">
            Already have an account? <a href="/login">Log in</a>
          </p>
        </div>

        <p className="login-footer">© 2026 circl$</p>
      </section>

      <aside className="login-visual" aria-hidden="true">
        <video src={panelVideo} autoPlay muted loop playsInline />
        <div className="login-visual-overlay" />
        <p className="login-quote">
          Your interests deserve <span>a place of their own.</span>
        </p>
      </aside>
    </main>
  );
}