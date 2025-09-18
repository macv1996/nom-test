import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export const PrivateRoute = ({ children, requireAuth, redirectTo }) => {

  const { accessToken } = useAuthContext();

  if (requireAuth && !accessToken) {
    return <Navigate to={redirectTo} replace />;
  }
  if (!requireAuth && accessToken) {
    return <Navigate to={redirectTo} replace />;
  }
  return children;

};


