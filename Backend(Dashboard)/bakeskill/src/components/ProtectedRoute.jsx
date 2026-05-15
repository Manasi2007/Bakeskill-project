import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
   const isAdmin = sessionStorage.getItem("isAdmin");

  return isAdmin === "true" ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;