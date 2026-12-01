import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accepted, setAccepted] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const res = await axios.get("http://localhost:8081/user/me", { withCredentials: true });
      setUser(res.data);

      if (res.data.role === "ROLE_HUMANITARIAN") {
        try {
          const h = await axios.get(`http://localhost:8081/humanitarian/${res.data.id}`, { withCredentials: true });
          setAccepted(h.data.accepted ?? "UNDECIDED");
        } catch (e) {
          setAccepted("UNDECIDED");
        }
      } else {
        setAccepted(null);
      }
    } catch (e) {
      setUser(null);
      setAccepted(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const hasRole = (...roles) => user !== null && roles.includes(user.role);

  // an organization that the admin has approved
  const isApprovedHumanitarian = user?.role === "ROLE_HUMANITARIAN" && accepted === "ACCEPTED";

  return (
    <AuthContext.Provider
      value={{ user, accepted, loading, hasRole, isApprovedHumanitarian, refreshUser, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}