import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");
  return <main className="shell">
    <header className="topbar"><div className="brand">JoinTrack <span>Pro</span></div><nav className="nav"><ThemeToggle/><Link className="btn" href="/login">Sign in</Link><Link className="btn primary" href="/register">Get started</Link></nav></header>
    <section className="hero"><div className="eyebrow">Telegram growth analytics workspace</div><h1>Every join request.<br/>One clear dashboard.</h1><p>Manage your landing pages, connect your Telegram bots and understand exactly when join requests arrive. JoinTrack Pro brings your tracking workflow into one workspace.</p><div className="nav"><Link className="btn primary" href="/register">Create your workspace →</Link><Link className="btn" href="/login">I already have an account</Link></div></section>
    <section className="feature-list"><article className="card"><h3>Multi-user workspace</h3><p>Your account and workspace are separated from every other customer.</p></article><article className="card"><h3>Time-based request logs</h3><p>Prepare to review request activity with precise timestamps and campaign context.</p></article><article className="card"><h3>Meta event visibility</h3><p>Track event delivery status and troubleshoot conversion integrations in one place.</p></article></section>
  </main>;
}
