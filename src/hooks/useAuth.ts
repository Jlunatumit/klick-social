import { useAuthStore } from "@/store/useAuthStore";
import type { Role } from "@/types";

export const useAuth = () => {
  // TODO: Check token expiration
  const { user, isAuthenticated, login, logout } = useAuthStore();

  const checkRole = (roles: Role[]) => {
    return user && roles.includes(user.role);
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
    checkRole,
  };
};
