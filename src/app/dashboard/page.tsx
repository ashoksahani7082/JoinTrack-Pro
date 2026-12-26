import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoutButton } from "@/components/logout-button";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const workspace = user.memberships[0]?.workspace;
  return <main className="shell">
    <header className="topbar"><div className="brand">JoinTrack <span>Pro</span></div><nav className="nav"><ThemeToggle/><LogoutButton/></nav></header>
    <section className="dashboard-head"><div><div className="eyebrow">Workspace overview</div><h1 style={{fontFamily:"Manrope",fontSize:34,margin:"8px 0"}}>Good to see you, {user.name}</h1><p className="muted">{workspace?.name || "Your workspace"} · {user.email}</p></div><span className="pill">{user.role === "ADMIN" ? "SUPER ADMIN" : "ACTIVE WORKSPACE"}</span></section>
    <div className="grid" style={{marginTop:28}}>{[["Landing pages","0","Create your first page"],["Join requests","0","Waiting for Telegram connection"],["Approved requests","0","Approval tracking comes next"],["Meta events","0","Connect Meta in a later phase"]].map(([label,value,sub])=><article className="card" key={label}><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="muted" style={{fontSize:12}}>{sub}</div></article>)}</div>
    <h2 className="section-title">Your workspace</h2>
    <section className="card"><div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center"}}><div><strong>{workspace?.name || "Workspace"}</strong><p className="muted" style={{marginBottom:0,fontSize:13}}>Timezone: {workspace?.timezone || "Asia/Kolkata"}</p></div><span className="pill">{workspace?.status || "ACTIVE"}</span></div><div className="empty" style={{marginTop:20}}>Your account is ready. Landing page builder and Telegram connections will be added in the next development phases.</div></section>
    <h2 className="section-title">Coming next</h2><div className="feature-list"><article className="card"><h3>Landing page builder</h3><p>Create and publish tracking pages without editing code.</p></article><article className="card"><h3>Telegram connections</h3><p>Connect your own bot and channel securely.</p></article><article className="card"><h3>Request timeline</h3><p>Review request, approval and Meta event timestamps.</p></article></div>
  </main>;
}
