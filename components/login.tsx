"use client";

import { backendFetch as fetch, standalone } from "@/lib/site-urls";
import { FormEvent, useState } from "react";
import { ShieldCheck, LogIn } from "lucide-react";
export type User = { id: string; displayName: string; email: string };
type AuthReply = { error?: string; recoveryCodes?: string[]; user?: User };
type PasskeyStart = { options?: Parameters<typeof import("@simplewebauthn/browser").startAuthentication>[0]["optionsJSON"]; challengeId: string; error?: string };
export default function Login({ linkRequired = false, onSignIn }: { linkRequired?: boolean; onSignIn: (user?: User) => void }) {
  const [mode, setMode] = useState<"login" | "register" | "recover" | "codes">("login");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [confirmation, setConfirmation] = useState(""); const [recoveryCode, setRecoveryCode] = useState(""); const [codes, setCodes] = useState<string[]>([]); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const [registeredUser, setRegisteredUser] = useState<User>();
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      if (mode !== "login" && password !== confirmation) throw new Error("The new passwords do not match.");
      const endpoint = mode === "register" ? "/api/auth/register" : mode === "recover" ? "/api/auth/recover" : "/api/auth/login";
      const body = mode === "recover" ? { email, recoveryCode, password } : { email, password };
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await response.json() as AuthReply;
      if (!response.ok) throw new Error(data.error ?? "Unable to complete this action.");
      setPassword(""); setConfirmation("");
      if (data.recoveryCodes) { setRegisteredUser(data.user); setCodes(data.recoveryCodes); setMode("codes"); return; }
      onSignIn(data.user);
    } catch (e) { setError(e instanceof Error ? e.message : "Connection failed. Please retry."); }
    finally { setBusy(false); }
  }
  async function loginPasskey() {
    setBusy(true);
    setError("");
    try {
      const [{ startAuthentication }, start] = await Promise.all([
        import("@simplewebauthn/browser"),
        fetch("/api/auth/passkey/login-options", { method: "POST" }).then(r => r.json() as Promise<PasskeyStart>),
      ]);
      if (!start.options) throw new Error(start.error ?? "Unable to start Passkey sign-in.");
      const response = await startAuthentication({ optionsJSON: start.options });
      const result = await fetch("/api/auth/passkey/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: start.challengeId, response }),
      });
      const data = await result.json() as AuthReply;
      if (!result.ok) throw new Error(data.error ?? "Passkey verification failed.");
      onSignIn(data.user);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Passkey sign-in failed.");
      setBusy(false);
    }
  }
  return <main className="sign-in-shell"><section className="sign-in-panel"><div className="sign-in-brand"><span className="brand-mark">C</span><span><strong>ChatHub</strong><small>Private workspace</small></span></div><div className="sign-in-copy"><span className="eyebrow">Secure sign-in</span><h1>Your private space, ready when you are.</h1><p>{standalone ? "Create an email account and add a Passkey in account settings." : "Create an email account or sign in with ChatGPT. You can link other methods in account settings."}</p></div>{linkRequired ? <div className="auth-notice"><ShieldCheck /><span>This email already has an account. Sign in with email first, then link ChatGPT in account settings.</span></div> : null}{mode === "codes" ? <div className="recovery-panel"><h2>Save your recovery codes now</h2><p>Each code works once. You cannot view these codes again after leaving this page.</p><pre>{codes.join("\n")}</pre><button className="auth-submit" onClick={() => { void navigator.clipboard?.writeText(codes.join("\n")); }}>Copy recovery codes</button><button className="auth-link" onClick={() => onSignIn(registeredUser)}>I saved them — open ChatHub</button></div> : <div className="sign-in-options">{!standalone && <a className="provider-button primary-provider" href="/signin-with-chatgpt?return_to=%2F" target="_top"><span className="provider-icon">C</span><span><strong>Continue with ChatGPT</strong><small>Link to an email account in settings</small></span><LogIn /></a>}<button className="provider-button" disabled={busy} onClick={() => void loginPasskey()}><span className="provider-icon"><ShieldCheck /></span><span><strong>Sign in with Passkey</strong><small>Use device biometrics or a security key</small></span></button><div className="sign-in-divider"><span>{mode === "login" ? "Or use email" : mode === "register" ? "Create an email account" : "Use a recovery code"}</span></div><div className="auth-tabs"><button className={mode === "login" ? "active" : ""} disabled={busy} onClick={() => { setMode("login"); setPassword(""); setConfirmation(""); setError(""); }}>Sign in</button><button className={mode === "register" ? "active" : ""} disabled={busy} onClick={() => { setMode("register"); setPassword(""); setConfirmation(""); setError(""); }}>Register</button><button className={mode === "recover" ? "active" : ""} disabled={busy} onClick={() => { setMode("recover"); setPassword(""); setConfirmation(""); setError(""); }}>Recover</button></div><form className="auth-form" onSubmit={submit}><label>Email<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>{mode === "recover" ? <label>Recovery Code<input autoComplete="off" required value={recoveryCode} onChange={(e) => setRecoveryCode(e.target.value)} /></label> : null}<label>{mode === "recover" ? "New password" : "Password"}<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={12} maxLength={128} required value={password} onChange={(e) => setPassword(e.target.value)} /><small>At least 12 characters</small></label>{mode !== "login" ? <label>Confirm new password<input type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={confirmation} onChange={e => setConfirmation(e.target.value)} /></label> : null}{error ? <p className="send-error" role="alert">{error}</p> : null}<button className="auth-submit" disabled={busy}>{busy ? "Working…" : mode === "register" ? "Create account" : mode === "recover" ? "Reset password" : "Sign in with email"}</button></form>{mode === "register" ? <p className="auth-footnote">Registration provides one-use recovery codes. Keep them safe. Email verification is not available.</p> : null}</div>}<p className="sign-in-foot"><ShieldCheck /> Passwords and recovery codes are stored as secure hashes.</p></section><aside className="sign-in-aside"><span className="aside-chip">CHAT HUB</span><h2>Multiple ways in,<br />one private account.</h2><div className="identity-map"><div><span>Email + password</span><b>Register and sign in independently</b></div><div><span>{standalone ? "Passkey" : "ChatGPT · Passkey"}</span><b>Link to your existing account</b></div><div><span>Messages & attachments</span><b>Keep your content together</b></div></div><p>Linked sign-in methods share one ChatHub account and the same saved content.</p></aside></main>;
}

