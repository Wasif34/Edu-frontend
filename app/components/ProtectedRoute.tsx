// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router";
import { useAuth } from "~/context/authContext";

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
};
