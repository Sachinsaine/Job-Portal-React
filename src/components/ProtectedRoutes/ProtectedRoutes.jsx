import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../Loader/Loader";

export const ProtectedRoutes = () => {
  const { loading, isAuthenticated } = useContext(AuthContext);
  if (loading) {
    return <Loader />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" />;
};
