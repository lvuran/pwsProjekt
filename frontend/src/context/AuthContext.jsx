import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const res = await axios.get("http://localhost:8081/user/me", { withCredentials: true });
      setUser(res.data);
    } catch (e) {
      setUser(null);   // 401 means not logged in
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  // true if the user has one of the given roles
  const hasRole = (...roles) => user !== null && roles.includes(user.role);

  return (
    <AuthContext.Provider value={{ user, loading, hasRole, refreshUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}