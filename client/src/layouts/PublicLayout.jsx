import { Outlet } from "react-router-dom";
export default function PublicLayout(){ return <><div className="system-banner">PulseWorks AI <span>| development</span></div><main className="auth-shell"><Outlet /></main></>; }
