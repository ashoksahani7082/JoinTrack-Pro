import { AuthForm } from "@/components/auth-form";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
export default function LoginPage(){return <main className="auth-wrap"><section className="auth-card"><div className="topbar"><Link className="brand" href="/">JoinTrack <span>Pro</span></Link><ThemeToggle/></div><h1>Welcome back</h1><p className="muted">Sign in to your workspace.</p><AuthForm mode="login"/></section></main>}
