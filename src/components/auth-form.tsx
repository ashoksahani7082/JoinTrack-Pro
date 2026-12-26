"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch("/api/auth/" + mode, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong");
      router.push("/dashboard"); router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Request failed"); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit}>
    {mode === "register" && <div className="field"><label>Full name</label><input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required minLength={2} placeholder="Your name"/></div>}
    <div className="field"><label>Email address</label><input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></div>
    <div className="field"><label>Password</label><input type="password" autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} placeholder="At least 8 characters"/></div>
    {error && <p className="error">{error}</p>}
    <button className="btn primary" style={{width:"100%"}} disabled={busy}>{busy ? "Please wait..." : mode==="login" ? "Sign in" : "Create account"}</button>
    <p className="auth-foot">{mode==="login" ? "New to JoinTrack Pro? " : "Already have an account? "}<Link href={mode==="login"?"/register":"/login"}>{mode==="login"?"Create account":"Sign in"}</Link></p>
  </form>;
}
