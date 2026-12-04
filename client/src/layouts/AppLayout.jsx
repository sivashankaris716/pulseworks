import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Search, LayoutDashboard, BarChart3, Settings, Shield, LogOut, Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function AppLayout(){
 const {user,logout}=useAuth(); const navigate=useNavigate();
 async function exit(){await logout();navigate("/login");}
 return <><div className="system-banner">PulseWorks AI <span>| development</span></div><div className="app-shell">
 <header className="topbar"><div className="brand"><Zap size={20}/> PulseWorks</div><div className="search"><Search size={16}/><input placeholder="Search workspace"/></div><div className="profile"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><span>{user?.name}</span><button className="icon-btn" onClick={exit} title="Logout"><LogOut size={17}/></button></div></header>
 <div className="body-layout"><aside className="sidebar"><div className="side-label">WORKSPACE</div><NavLink to="/tasks"><LayoutDashboard size={17}/> Tasks</NavLink><NavLink to="/analytics"><BarChart3 size={17}/> Analytics</NavLink><NavLink to="/settings"><Settings size={17}/> Settings</NavLink>{user?.role==="admin"&&<><div className="side-label admin-label">ADMINISTRATION</div><NavLink to="/admin"><Shield size={17}/> Admin</NavLink></>}</aside><main className="main-content"><Outlet/></main></div></div></>;
}
