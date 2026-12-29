import { useAuth } from "@clerk/react";
import { Navigate, Outlet } from "react-router-dom";

export function AuthRoute() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  if (isSignedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

