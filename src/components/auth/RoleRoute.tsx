import { useAuth } from "@/hooks/useAuth";
import { PATHS } from "@/routes/paths";
import type { Role } from "@/types/auth";
import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";

interface Props {
  allowedRoles: Role[];
}

export const RoleRoute = ({ allowedRoles }: Props) => {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={PATHS.UNAUTHORIZED} replace />;
  }

  return <Outlet />;
};
