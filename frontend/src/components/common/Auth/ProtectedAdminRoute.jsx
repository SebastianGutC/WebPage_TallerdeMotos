// src/components/Auth/ProtectedAdminRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth} from "../../../context/UseAuth";

const ProtectedAdminRoute = ({ children }) => {
  const { usuario, isAuthenticated } = useAuth();

  if (!isAuthenticated || usuario?.rol !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedAdminRoute;