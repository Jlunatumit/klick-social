import { Navigate, Outlet, useLocation } from "react-router-dom";
import { PATHS } from "@routes/paths";
import { useAuth } from "@/hooks/useAuth";

export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={PATHS.LOGIN} state={{ from: location }} replace />
  );
};
