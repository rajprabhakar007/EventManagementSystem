// components/RoleRedirect.jsx
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const RoleRedirect = () => {
  const { user, loading } = useAuth();


  if (loading) return <div>Loading...</div>;


  if (!user) return <Navigate to="/landingPage" />;


  if (user.role === "organizer") {
    return <Navigate to="/organizer" />;
  } else {
    return <Navigate to="/dashboard" />;
  }
};

export default RoleRedirect;