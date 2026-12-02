import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ roles, requireApproved, children }) {
  const { user, loading, hasRole, isApprovedHumanitarian } = useAuth();

  if (loading) return <p>Učitavanje...</p>;
  if (!user) return <Navigate to="/loginPage" replace />;
  if (roles && !hasRole(...roles)) return <Navigate to="/homePage" replace />;
  if (requireApproved && !isApprovedHumanitarian) return <Navigate to="/profilePage" replace />;

  return children;
}

export default ProtectedRoute;