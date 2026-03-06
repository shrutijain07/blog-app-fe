import React from "react";
import { useAuth } from "./AuthContext";
import { Navigate } from "react-router-dom";

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return user ? <Navigate to="/blogs/dashboard" replace /> : children;
}

export default PublicRoute;
