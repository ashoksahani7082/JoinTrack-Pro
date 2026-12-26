import { AuthForm } from "@/components/auth-form";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
export default function RegisterPage(){return <main className="auth-wrap"><section className="auth-card"><div className="topbar"><Link className="brand" href="/">JoinTrack <span>Pro</span></Link><ThemeToggle/></div><h1>Create your account</h1><p className="muted">Your workspace will be created automatically.</p><AuthForm mode="register"/></section></main>}
