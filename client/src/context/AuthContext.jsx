import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("pw_token")) api.get("/auth/me").then(r => setUser(r.data.user)).catch(() => localStorage.removeItem("pw_token")).finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  const authenticate = data => { localStorage.setItem("pw_token", data.token); setUser(data.user); };
  const logout = async () => { try { await api.post("/auth/logout"); } catch {} localStorage.removeItem("pw_token"); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, authenticate, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
