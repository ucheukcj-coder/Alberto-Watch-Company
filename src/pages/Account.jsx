import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import watches from "../data/watches.json";
import readApiJson from "../utils/readApiJson.js";
import { firebaseApp } from "../firebase.js";
import apiFetch from "../utils/apiFetch.js";

const accountImage = watches[0];

export default function Account() {
  const location = useLocation();
  const navigate = useNavigate();
  const requestedPath = location.state?.from;
  const returnTo = requestedPath?.pathname?.startsWith("/") && !requestedPath.pathname.startsWith("//")
    ? `${requestedPath.pathname}${requestedPath.search || ""}${requestedPath.hash || ""}`
    : null;
  const returningToCheckout = returnTo?.startsWith("/checkout");
  const [mode, setMode] = useState("login");
  const [account, setAccount] = useState(null);
  const [isChecking, setIsChecking] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [verificationEmail, setVerificationEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const response = await apiFetch("/api/auth/me");
        if (response.ok) {
          const result = await readApiJson(response, "Account service is unavailable. The backend may not be deployed yet.");
          if (active) {
            setAccount(result.account);
            if (result.account && returnTo) navigate(returnTo, { replace: true });
          }
        }
      } catch {
        // The form remains available if the account API is offline.
      } finally {
        if (active) setIsChecking(false);
      }
    }

    checkSession();
    return () => {
      active = false;
    };
  }, [navigate, returnTo]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setNotice("");

    try {
      const endpoint = mode === "verify" ? "verify-email" : mode === "register" ? "register" : "login";
      const body = mode === "verify"
        ? { email: verificationEmail, code: verificationCode }
        : form;
      const response = await apiFetch(`/api/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await readApiJson(response, "Account service is unavailable. The backend may not be deployed yet.");

      if (!response.ok) throw new Error(result.error || "We could not sign you in.");
      if (mode === "register") {
        setVerificationEmail(result.email);
        setVerificationCode("");
        setForm({ name: "", email: result.email, password: "" });
        setMode("verify");
        setNotice(`We sent a six-digit code to ${result.email}.`);
        return;
      }

      setAccount(result.account);
      setForm({ name: "", email: "", password: "" });
      if (returnTo) {
        navigate(returnTo, { replace: true });
        return;
      }
      setNotice(mode === "register" ? "Your account is ready." : "You are signed in.");
    } catch (requestError) {
      setError(requestError.message || "The account service is unavailable. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResendCode() {
    setIsSubmitting(true);
    setError("");
    setNotice("");

    try {
      const response = await apiFetch("/api/auth/resend-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: verificationEmail }),
      });
      const result = await readApiJson(response, "Account service is unavailable. The backend may not be deployed yet.");
      if (!response.ok) throw new Error(result.error || "We could not resend the code.");
      setNotice(`A new code was sent to ${result.email}.`);
    } catch (requestError) {
      setError(requestError.message || "We could not resend the code. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setIsSubmitting(true);
    setError("");
    setNotice("");

    try {
      const { getAuth, GoogleAuthProvider, signInWithPopup } = await import("firebase/auth");
      const firebaseAuth = getAuth(firebaseApp);
      const credential = await signInWithPopup(firebaseAuth, new GoogleAuthProvider());
      const idToken = await credential.user.getIdToken();
      const response = await apiFetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const result = await readApiJson(response, "Account service is unavailable. The backend may not be deployed yet.");
      if (!response.ok) throw new Error(result.error || "Google sign-in failed.");

      setAccount(result.account);
      if (returnTo) navigate(returnTo, { replace: true });
    } catch (requestError) {
      const message = requestError.code === "auth/popup-closed-by-user"
        ? "Google sign-in was cancelled."
        : requestError.message || "Google sign-in is unavailable. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLogout() {
    setIsSubmitting(true);
    setError("");
    setNotice("");

    try {
      const response = await apiFetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("We could not sign you out. Please try again.");
      const { getAuth, signOut } = await import("firebase/auth");
      const firebaseAuth = getAuth(firebaseApp);
      await signOut(firebaseAuth);
      setAccount(null);
      setMode("login");
      setNotice("You are signed out.");
    } catch (requestError) {
      setError(requestError.message || "The account service is unavailable. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="account-page" aria-labelledby="account-title">
      <div className="account-visual">
        <img src={accountImage.image} alt={accountImage.alt} />
        <div className="account-visual-copy">
          <p className="eyebrow">Alberto Watch Company</p>
          <h1>Your collection, kept close.</h1>
          <p>Personal service for the pieces that stay with you.</p>
        </div>
      </div>

      <div className="account-panel">
        <div className="account-panel-inner">
          {isChecking ? (
            <p className="account-checking" role="status">Checking your account...</p>
          ) : account ? (
            <div className="account-member">
              <p className="eyebrow">Your account</p>
              <h2 id="account-title">Welcome, {account.name}.</h2>
              <p className="account-member-email">{account.email}</p>
              {notice && <p className="account-message" role="status">{notice}</p>}
              {error && <p className="account-message account-message-error" role="alert">{error}</p>}
              <div className="account-member-actions">
                <Link className="button button-gold" to="/collections">Explore collections</Link>
                <button className="account-logout" type="button" onClick={handleLogout} disabled={isSubmitting}>
                  {isSubmitting ? "Signing out..." : "Sign out"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="eyebrow">Member access</p>
              <h2 id="account-title">
                {mode === "verify" ? "Verify your email." : mode === "register" ? "Create your account." : "Welcome back."}
              </h2>
              <p className="account-intro">
                {mode === "verify"
                  ? `Enter the six-digit code sent to ${verificationEmail}.`
                  : mode === "register"
                    ? returningToCheckout ? "Create an account to continue with checkout." : "Keep your details close for a more personal visit."
                    : returningToCheckout ? "Sign in to continue with checkout." : "Sign in to continue to your account."}
              </p>

              {mode !== "verify" && (
                <div className="account-switch" role="tablist" aria-label="Account access">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "login"}
                    className={mode === "login" ? "is-active" : ""}
                    onClick={() => switchMode("login")}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "register"}
                    className={mode === "register" ? "is-active" : ""}
                    onClick={() => switchMode("register")}
                  >
                    Create account
                  </button>
                </div>
              )}

              <form className="account-form" onSubmit={handleSubmit}>
                {mode === "verify" ? (
                  <>
                    <label htmlFor="account-code">Verification code</label>
                    <input
                      id="account-code"
                      name="code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      value={verificationCode}
                      onChange={(event) => setVerificationCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                      required
                    />
                  </>
                ) : (
                  <>
                {mode === "register" && (
                  <>
                    <label htmlFor="account-name">Full name</label>
                    <input
                      id="account-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                      minLength={2}
                      maxLength={120}
                      required
                    />
                  </>
                )}

                <label htmlFor="account-email">Email address</label>
                <input
                  id="account-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  required
                />

                <label htmlFor="account-password">Password</label>
                <input
                  id="account-password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  minLength={8}
                  maxLength={128}
                  required
                />
                  </>
                )}

                {error && <p className="account-message account-message-error" role="alert">{error}</p>}
                {notice && <p className="account-message" role="status">{notice}</p>}

                <button className="button button-gold" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Please wait..." : mode === "verify" ? "Verify email" : mode === "register" ? "Send verification code" : "Sign in"}
                </button>
              </form>

              {mode === "verify" ? (
                <div className="account-verification-actions">
                  <button className="account-logout" type="button" onClick={handleResendCode} disabled={isSubmitting}>
                    Resend code
                  </button>
                  <button className="account-logout" type="button" onClick={() => switchMode("register")} disabled={isSubmitting}>
                    Change email
                  </button>
                </div>
              ) : (
                <>
                  <button className="account-google-button" type="button" onClick={handleGoogleSignIn} disabled={isSubmitting}>
                    <span aria-hidden="true">G</span>
                    Continue with Google
                  </button>
                  <p className="account-footnote">Your password is securely hashed before it is stored.</p>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}