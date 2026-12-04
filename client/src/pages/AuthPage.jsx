import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
export default function AuthPage({ signup=false }) {
 const [form,setForm]=useState({name:"",email:"",password:""}); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const {authenticate}=useAuth(); const navigate=useNavigate();
 async function submit(e){e.preventDefault();setError("");setBusy(true);try{const {data}=await api.post(`/auth/${signup?"signup":"login"}`,form);authenticate(data);navigate("/tasks");}catch(err){setError(err.response?.data?.message||"Unable to connect to server");}finally{setBusy(false);}}
 return <section className="auth-card"><div className="logo-mark">PW</div><p className="eyebrow">YOUR TEAM WORKSPACE</p><h1>{signup?"Create your workspace":"Welcome back"}</h1><p className="muted">{signup?"Set up your PulseWorks account.":"Sign in to continue to your workspace."}</p>
 {error&&<div className="error">{error}</div>}<form onSubmit={submit} className="form-stack">{signup&&<label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>}<label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@company.com"/></label><label>Password<input required type="password" minLength="6" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 6 characters"/></label><button className="primary full" disabled={busy}>{busy?"Please wait…":signup?"Create account":"Log in"}</button></form>
 <p className="auth-switch">{signup?"Already have an account?":"New here?"} <Link to={signup?"/login":"/signup"}>{signup?"Log in":"Create a workspace"}</Link></p></section>;
}
