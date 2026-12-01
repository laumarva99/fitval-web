import { Navigate, Outlet, useLocation } from "react-router";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role?: "member" | "staff";
};

export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { token, user, isLoading } = useCurrentUser();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (isLoading) {
    return <p>Cargando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}